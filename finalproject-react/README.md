# FinalProject — React version

Магазин, переписаний з чистого HTML/JS на **React + React Router** (Vite).
Функціонал повністю збережено, додано маршрутизацію сторінок, а текстові
кнопки (`×`, `+`, `-`) замінено на SVG-іконки.

## Запуск

```bash
npm install
npm run dev
```

Відкрий адресу, яку покаже Vite (зазвичай http://localhost:5173).

Збірка для продакшну:

```bash
npm run build      # створює папку dist/
npm run preview    # локальний перегляд зібраного проєкту
```

## Структура

```
src/
  main.jsx                # точка входу: BrowserRouter + CartProvider
  App.jsx                 # маршрути (Routes/Route)
  index.css               # стилі (перенесені зі старого style.css + доповнення)
  context/
    CartContext.jsx       # стан кошика (додавання, кількість, сума) через Context
  components/
    Layout.jsx            # каркас: Header + CartSidebar + сторінка + Footer
    Header.jsx            # лого, бургер-меню, іконка кошика (SVG)
    Footer.jsx            # контакти
    CartSidebar.jsx       # кошик, лічильники, форма оформлення, валідація
    ProductCard.jsx       # картка товару
    icons/Icons.jsx       # інлайн SVG-іконки (замість символів ×, +, -)
  pages/
    Home.jsx              # "/"            — усі товари
    CategoryPage.jsx      # "/category/:category" — товари за категорією
    ProductPage.jsx       # "/product/:id" — сторінка товару (замість модалки)
    NotFound.jsx          # "*"            — 404
  assets/img/             # локальні зображення
```

## Маршрути (React Router)

| Шлях                    | Сторінка                                   |
| ----------------------- | ------------------------------------------ |
| `/`                     | головна — усі товари                        |
| `/category/beauty`      | категорія Beauty                            |
| `/category/groceries`   | категорія Food                              |
| `/category/furniture`   | категорія Home                              |
| `/product/:id`          | детальна сторінка товару (замінює модалку)  |
| `*`                     | 404                                         |

## Що змінилось порівняно зі старою версією

- Уся логіка перенесена в React-компоненти; стан кошика — через `CartContext`
  (замість прямих звертань до DOM і глобального масиву `cart`).
- Переходи між категоріями та сторінкою товару — через **React Router**
  (`Link`, `NavLink`, `useParams`, `useNavigate`).
- Кнопки `×` (закрити кошик / видалити товар) та `+` / `-` (лічильник)
  замінено на **інлайн SVG-іконки** (`src/components/icons/Icons.jsx`).
- Збільшення зображення товару (стара модалка) замінено окремою
  маршрутизованою сторінкою `/product/:id`.

## Залити зміни у свій GitLab-репозиторій

```bash
# у папці проєкту
git init
git add .
git commit -m "Migrate project to React + React Router"
git remote add origin https://gitlab.com/julia_lezhenko/finalproject-react.git
git push -u origin master
```

> Якщо хочеш залишити той самий репозиторій, заміни його вміст файлами з цієї
> папки, потім `git add . && git commit -m "..." && git push`.
