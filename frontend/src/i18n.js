
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "app_title": "Simple E-commerce",
      "cart": "Cart",
      "login": "Login",
      "register": "Register",
      "logout": "Logout",
      "welcome": "Welcome, {{name}}",
      "email": "Email",
      "password": "Password",
      "name": "Name",
      "select_language": "Select your language",
      "add_to_cart": "Add to cart",
      "buy_now": "Buy now",
      "product_not_found": "Product not found",
      "your_cart": "Your cart",
      "checkout": "Checkout",
      "continue_shopping": "Continue shopping",
      "qty": "Qty",
      "total": "Total",
      "purchase_success": "Purchase successful",
      "register_success": "Registration successful",
      "login_success": "Login successful",
      "added_to_cart": "Added to cart",
      "admin_panel": "Admin Panel",
      "create_product": "Create Product",
      "edit_product": "Edit Product",
      "delete": "Delete",
      "title": "Title",
      "price": "Price",
      "description": "Description",
      "save": "Save"
    }
  },
  hi: {
    translation: {
      "app_title": "सरल ई-कॉमर्स",
      "cart": "कार्ट",
      "login": "लॉगिन",
      "register": "पंजीकरण",
      "logout": "लॉग आउट",
      "welcome": "स्वागत है, {{name}}",
      "email": "ईमेल",
      "password": "पासवर्ड",
      "name": "नाम",
      "select_language": "अपनी भाषा चुनें",
      "add_to_cart": "कार्ट में जोड़ें",
      "buy_now": "अभी खरीदें",
      "product_not_found": "उत्पाद नहीं मिला",
      "your_cart": "आपकी कार्ट",
      "checkout": "चेकआउट",
      "continue_shopping": "खरीदारी जारी रखें",
      "qty": "संख्या",
      "total": "कुल",
      "purchase_success": "खरीदारी सफल",
      "register_success": "पंजीकरण सफल",
      "login_success": "लॉगिन सफल",
      "added_to_cart": "कार्ट में जोड़ा गया",
      "admin_panel": "प्रशासक पैनल",
      "create_product": "उत्पाद बनाएं",
      "edit_product": "उत्पाद संपादित करें",
      "delete": "हटाएं",
      "title": "शीर्षक",
      "price": "मूल्य",
      "description": "विवरण",
      "save": "सहेजें"
    }
  },
  es: {
    translation: {
      "app_title": "Comercio Electrónico",
      "cart": "Carrito",
      "login": "Iniciar sesión",
      "register": "Registrarse",
      "logout": "Cerrar sesión",
      "welcome": "Bienvenido, {{name}}",
      "email": "Correo",
      "password": "Contraseña",
      "name": "Nombre",
      "select_language": "Selecciona tu idioma",
      "add_to_cart": "Agregar al carrito",
      "buy_now": "Comprar ahora",
      "product_not_found": "Producto no encontrado",
      "your_cart": "Tu carrito",
      "checkout": "Pagar",
      "continue_shopping": "Seguir comprando",
      "qty": "Cant.",
      "total": "Total",
      "purchase_success": "Compra exitosa",
      "register_success": "Registro exitoso",
      "login_success": "Inicio de sesión exitoso",
      "added_to_cart": "Agregado al carrito",
      "admin_panel": "Panel Admin",
      "create_product": "Crear producto",
      "edit_product": "Editar producto",
      "delete": "Eliminar",
      "title": "Título",
      "price": "Precio",
      "description": "Descripción",
      "save": "Guardar"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('lang') || 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  });

export default i18n;
