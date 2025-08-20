

````markdown
# Mini Event Manager

A simple event manager page built using the **Next-Forge Turbo Template**.  
This app allows users to add, list, search, and delete events – all on the client-side, with optional persistence to `localStorage`.

---

## 🚀 Features
- Add events with **name** and **date**  
- View events in a clean, mobile-friendly list  
- Delete events individually  
- Optional persistence with **localStorage**  
- Search filter for event names  
- Styled with **Tailwind CSS** (light + dark theme supported)  

---

## 📂 Setup & Run

Clone the repo and navigate to the web app:

cd apps/web
pnpm install
pnpm dev

````

```bash
cd apps/web
pnpm install
pnpm dev
```

The app will be running at:
👉 [http://localhost:3001](http://localhost:3001)

---

## 📍 Event Manager Page

The event manager page is available at:

```text
/apps/web/app/[locale]/events/page.tsx
```

And it can be accessed in the browser at:

```text
http://localhost:3001/1/events
```

---

## 📸 Screenshots

### Desktop (Light Theme)


![Desktop Light](./screenshots/lightDesktop.png)


### Desktop (Dark Theme)


![Desktop Dark](./screenshots/darkDesktop.png)


### Mobile UI


![Mobile](./screenshots/mobile.png)


---

## 📝 Notes / Assumptions

* State is managed using `useState`.
* No backend or API calls – client-side only.
* Clean, responsive UI using **Tailwind CSS**.
* Works in both **light** and **dark** themes.

---


