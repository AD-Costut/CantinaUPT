// Online demo: the C# API is not running, so requests to it are answered here with sample data.
// Active only when the site is built with REACT_APP_DEMO=true. Nothing leaves the browser.
export const isDemo = process.env.REACT_APP_DEMO === "true";

const API = "https://localhost:7239";
const KEY = "cantinaDemoMenus";

const dish = (id, title, description, priceForUPT, portions, photo) => ({
  id,
  title,
  description,
  priceForUPT,
  priceOutsidersUPT: Number((priceForUPT * 1.2).toFixed(2)),
  portions,
  photo,
});

const sampleMenus = () => ({
  DailyMenu: [
    dish(1, "Ciorbă de legume", "Cu smântână și verdeață proaspătă", 8, 24, "ciorba"),
    dish(2, "Cârnați de pui", "Cu piure de cartofi și mazăre", 18, 15, "carnati"),
    dish(3, "Șnițel de pui", "Cu piure de cartofi și salată", 19.5, 12, "snitel"),
    dish(4, "Paste bolognese", "Cu sos de roșii și carne tocată", 16, 18, "paste"),
  ],
  StandardMenu: [
    dish(5, "Cartofi prăjiți", "Porție de 200 g", 7.5, 40, "cartofi"),
    dish(6, "Salată de varză", "Cu roșii, castraveți și porumb", 5, 30, "salata"),
    dish(7, "Orez cu legume", "Porție de 200 g", 7, 25, "orez"),
    dish(8, "Clătite", "Cu frișcă și sos de ciocolată", 10, 16, "clatite"),
  ],
});

const loadMenus = () => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) || sampleMenus();
  } catch {
    return sampleMenus();
  }
};

const toBase64 = (blob) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });

const reply = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

if (isDemo) {
  const realFetch = window.fetch.bind(window);
  const photos = {};
  let menus = loadMenus();

  const save = () => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify(menus));
    } catch {
      // A very large photo may not fit. The change still works until the page is reloaded.
    }
  };

  const withPicture = async ({ photo, ...item }) => {
    if (!photo) return item;
    photos[photo] ??= realFetch(`${process.env.PUBLIC_URL}/demo/${photo}.jpg`)
      .then((response) => response.blob())
      .then(toBase64);
    return { ...item, picture: await photos[photo] };
  };

  const fromForm = async (form) => {
    const item = {
      title: form.get("title"),
      description: form.get("description"),
      priceForUPT: Number(form.get("priceForUPT")),
      priceOutsidersUPT: Number(form.get("priceOutsidersUPT")),
      portions: Number(form.get("portions")),
    };
    const image = form.get("image");
    if (image instanceof File) item.picture = await toBase64(image);
    return item;
  };

  const answer = async (url, { method = "GET", headers = {}, body } = {}) => {
    const { pathname, searchParams } = new URL(url);

    if (pathname === "/api/Login") {
      if (method === "POST") return reply("User created successfully.");
      const email = (searchParams.get("email") || "").toLowerCase();
      if (!email.includes("@")) return reply("Not found", 404);
      return reply({ token: email });
    }

    // The demo token is just the email that was typed.
    const email = (headers.Authorization || "").replace("Bearer ", "");
    const isUptDomain = /@(.*\.)?upt\.ro$/.test(email);

    if (pathname === "/api/CheckUserIfAdmin") return reply(email === "admin@upt.ro");

    if (pathname === "/Daily" || pathname === "/Standard") {
      const ids = JSON.parse(body);
      menus[`${pathname.slice(1)}Menu`].forEach((item) => {
        if (ids.includes(item.id) && item.portions > 0) item.portions -= 1;
      });
      save();
      return reply("Menu added successfully!");
    }

    const [, , menu, , id] = pathname.split("/");
    if (!menus[menu]) return reply("Not found", 404);

    if (method === "GET") {
      const name = menu === "DailyMenu" ? "dailyMenu" : "standardMenu";
      return reply({
        isUptDomain,
        [name]: await Promise.all(menus[menu].map(withPicture)),
      });
    }

    if (method === "DELETE") {
      const ids = JSON.parse(body);
      menus[menu] = menus[menu].filter((item) => !ids.includes(item.id));
      save();
      return reply("Deleted");
    }

    const changes = await fromForm(body);
    if (method === "POST") {
      const addedItem = { id: Date.now(), ...changes };
      menus[menu].push(addedItem);
      save();
      return reply({ addedItem }, 201);
    }

    const item = menus[menu].find((x) => x.id === Number(id));
    if (!item) return reply("Not found", 404);
    if (changes.picture) delete item.photo;
    if (pathname.includes("/Picture/")) {
      if (changes.picture) item.picture = changes.picture;
    } else {
      Object.assign(item, changes);
    }
    save();
    return reply({ updatedItem: await withPicture(item) });
  };

  window.fetch = (url, options) =>
    String(url).startsWith(API) ? answer(String(url), options) : realFetch(url, options);
}
