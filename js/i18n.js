/**
 * Georgian ↔ English site translation
 */
(function () {
  const STORAGE_KEY = "siteLang";

  const DICT = {
    "უფასო დაბრუნება 30 დღის განმავლობაში!": "Free returns within 30 days!",
    "უფასო დაბრუნება 30 დღეში!": "Free returns within 30 days!",
    " გამოიწერეთ ჩვენი საინფორმაციო ბიულეტენი": " Subscribe to our newsletter",
    "გამოიწერეთ ჩვენი საინფორმაციო ბიულეტენი": "Subscribe to our newsletter",
    " გამოწერილია": " Subscribed",
    "გამოწერილია": "Subscribed",
    "პროდუქტების ძიება...": "Search for products...",
    "Search for products...": "Search for products...",
    "ქვეყანა/ვალუტა": "Country/Currency",
    "საქართველო (GEL ლ)": "Georgia (GEL)",
    "გერმანია (EUR €)": "Germany (EUR €)",
    "ამერიკა (USD $)": "USA (USD $)",
    "დიდი ბრიტანეთი (GPB £)": "United Kingdom (GBP £)",
    "შესვლა": "Log in",
    "რეგისტრაცია": "Sign up",
    "ჩემი ანგარიში": "My account",
    "შესვლა / რეგისტრაცია": "Log in / Sign up",
    "მოგესალმებით,": "Welcome,",
    "წაშლა": "Clear",
    "მთავარი": "Home",
    "კოლექცია": "Collection",
    "ჩვენს შესახებ": "About us",
    "იგრძენით რიტმი ისე, როგორც არასდროს": "Feel the rhythm like never before",
    "გაეცანით ჩვენს ბრენდულ ყურსასმენებს": "Explore our branded headphones",
    "ყურსასმენების შეძენა": "Shop headphones",
    "ახალი JBL პორტის დინამიკები": "New JBL portable speakers",
    "აღმოაჩინეთ ახალი JBL ბრენდის დინამიკები": "Discover the new JBL speaker lineup",
    "დინამიკების შეძენა": "Shop speakers",
    "წარმოგიდგენთ ახალი ბრენდის ტელევიზორებს": "Introducing new brand TVs",
    "აღმოაჩინეთ თქვენთვის სასურველი ტელევიზორები": "Find the TV that fits you",
    "ტელევიზორების შეძენა": "Shop TVs",
    "ახალი ტელევიზორები": "New TVs",
    "ისარგებლეთ": "Enjoy up to",
    "$100 დოლარამდე ": " $100 off ",
    "ფასდაკლებით ბოლო 4K მოდელებზე.": "on the latest 4K models.",
    "რაოდენობა შეზღუდულია": "Limited quantity",
    "ტელევიზორები": "TVs",
    "ყურსასმენები": "Headphones",
    "გამოსცადეთ ჩვენი ყურსასმენები პრემიუმ კლასის ჟღერადობით, შექმნილია": "Experience premium sound designed",
    "მუსიკის მოყვარულთათვის.": "for music lovers.",
    "დინამიკები": "Speakers",
    "აღმოაჩინეთ ჩვენს მიერ შემოთავაზებული მაღალი კლასის დინამიკები": "Discover our high-end speakers",
    "ჩვენი კოლექცია": "Our collection",
    "ყველას დათვალიერება": "View all",
    "Android ტელევიზორები": "Android TVs",
    "Gaming ყურსასმენები": "Gaming headphones",
    "Bluetooth დინამიკები": "Bluetooth speakers",
    "Smart ტელევიზორები": "Smart TVs",
    "მუსიკა გვაერთიანებს": "Music brings us together",
    "განიცადე უსაზღვრო სიამოვნება მუსიკის მოსმენით": "Enjoy endless pleasure from listening to music",
    "შეიძინეთ ახლავე": "Shop now",
    "ახალი ბრენდის ტელევიზორები": "New brand TVs",
    " შთამბეჭდავი ვიზუალებით და გრაფიკით აღფრთოვანებული დარჩებით": " Stunning visuals and graphics that will amaze you",
    "Tech Market-ის შესახებ": "About Tech Market",
    "წაიკითხეთ მეტი": "Read more",
    "დახურვა": "Close",
    "ჩვენი ბრენდები": "Our brands",
    "ყველა ბრენდის ნახვა": "View all brands",
    "ყველა ბრენდი": "All brands",
    "აღმოაჩინეთ ტოპ ხარისხის მოდელების ტელევიზორები, ": "Discover top-quality TV models, ",
    "რეკომენდებულია ნამდვილი პროფესიონალების მიერ": "recommended by real professionals",
    "● მარაგშია, 46 რაოდენობა": "● In stock, 46 available",
    "● მარაგშია, 13 რაოდენობა": "● In stock, 13 available",
    "● იჩქარეთ! მხოლოდ 3 დარჩა": "● Hurry! Only 3 left",
    "● მარაგშია, 145 რაოდენობა": "● In stock, 145 available",
    "● იჩქარეთ მხოლოდ 2 დარჩა": "● Hurry! Only 2 left",
    "● მარაგშია, 15 დარჩა": "● In stock, 15 left",
    "● მარაგშია, 9 რაოდენობა": "● In stock, 9 available",
    "● მარაგშია, 50 რაოდენობა": "● In stock, 50 available",
    "Skyworth 60G65H ეკრანი 4K რეზოლუციით": "Skyworth 60G65H 4K display",
    "ყველაზე მოთხოვნადი პროდუქტი": "Most popular product",
    " დააკვირდი გამოსახულებას უკეთესად": " Zoom in for a better view",
    "JBL პორტის CLIP 5 დინამიკი": "JBL portable CLIP 5 speaker",
    "ფერი:": "Color:",
    "ფასი:": "Price:",
    "კალათაში დამატება": "Add to cart",
    "ჩვენი მაღაზიები": "Our stores",
    "ეწვიეთ ჩვენ მთავარ ფილიალს": "Visit our main branch",
    "76 აკაკი წერეთლის გამზირი, თბილისი": "76 Akaki Tsereteli Ave, Tbilisi",
    "ორშაბათი - პარასკევი: 09:00 - 20:00": "Monday - Friday: 09:00 - 20:00",
    "შაბათი: 09:00 - 18:00": "Saturday: 09:00 - 18:00",
    "კვირა: დაკეტილია": "Sunday: Closed",
    "მიმართულებების ჩვენება": "Get directions",
    "ჩვები მეორე ფილიალი": "Our second branch",
    "26 ყაზბეგის გამზირი, თბილისი": "26 Kazbegi Ave, Tbilisi",
    "ორშაბათი - პარასკევი: 10:00 - 20:00": "Monday - Friday: 10:00 - 20:00",
    "შაბათი: 11:00 - 21:00": "Saturday: 11:00 - 21:00",
    "ყველაზე ხშირად მოძიებული პროდუქტები": "Most searched products",
    "უფასო მიტანის სერვისი $1000+ შეკვეთებზე": "Free delivery on orders $1000+",
    "კმაყოფილების განცდა ან უკან დაბრუნება და ანაზღაურება": "Satisfaction guaranteed or refund",
    "უფასო დაბრუნება 14 დღეში!": "Free returns within 14 days!",
    "ხელმისაწვდომები ვართ 24/7ზე": "We are available 24/7",
    "დაგვიკავშირდით ფოსტაზე, ან მობილურ ტელეფონზე": "Contact us by email or phone",
    "100% დაცული გადახდა": "100% secure payment",
    "დამატებითი ინფორმაცია": "Additional information",
    "პოპულარული კოლექცია": "Popular collection",
    "Audio მოწყობილობები": "Audio equipment",
    "მინი სტუდია": "Mini studio",
    "ბრენდული ტელევიზორები": "Branded TVs",
    "შემდეგი ინფორმაცია": "More information",
    "საინფორმაციო ბიულეტენი": "Newsletter",
    "გამოწერა": "Subscribe",
    "ჩვენთვის მისაღებია": "We accept",
    "პროდუქტები": "Products",
    "პროდუქტების გვერდი": "Products page",
    "პროდუქტი ვერ მოიძებნა": "No products found",
    "სცადეთ სხვა ძიება ან კატეგორია.": "Try another search or category.",
    "პროდუქტები GitHub Pages-ზე ხელმისაწვდომი არ არის": "Products are not available on GitHub Pages alone",
    "GitHub მხოლოდ HTML/CSS/JS-ს უსვამს. ბაზა XAMPP-შია თქვენს კომპიუტერზე. გაუშვით npm start ან დააყენეთ API_BASE js/config.js-ში.":
      "GitHub only hosts static files. The database runs on your PC in XAMPP. Run npm start or set API_BASE in js/config.js.",
    "პროდუქტები აქ ხელმისაწვდომი არ არის": "Products are not available here",
    "გაუშვით npm start ან გახსენით GitHub Pages საიტი.": "Run npm start locally, or open your GitHub Pages site.",
    "პროდუქტების ჩატვირთვა ვერ მოხერხდა": "Could not load products",
    "შეამოწმეთ API და ბაზა ჩართულია თუ არა.": "Check that the API and database are running.",
    "გაუშვით: npm run export-products (XAMPP-ით), შემდეგ commit და push data/products.json.":
      "Run: npm run export-products (with XAMPP on), then commit and push data/products.json.",
    "Add to Cart": "Add to cart",
    "Products are not available on GitHub Pages alone": "Products are not available on GitHub Pages alone",
    "Could not load products": "Could not load products",
    "Tech Market-ში ": "At Tech Market ",
    "Tech Market": "Tech Market",
    "Tech Marketში": "At Tech Market",
    "Tech Market-ში": "At Tech Market",
    "Powered by Google": "Powered by Google",
    "Visa, Mastercard, Amex, PayPal": "Visa, Mastercard, Amex, PayPal",
    "We deliver in 48 hours max!": "We deliver in 48 hours max!",
    "Your email": "Your email",
    "Username": "Username",
    "Email": "Email",
    "Password": "Password",
  };

  const ABOUT_LONG = {
    "გვსურს, ტექნოლოგიებისა და ცხოვრების სტილის პროდუქტების უახლესი ინოვაციები პირდაპირ თქვენს ხელში მოგაწოდოთ.":
      "We want to put the latest innovations in technology and lifestyle products directly in your hands.",
    "ჩვენი მოგზაურობა მარტივი იდეით დაიწყო - მოწინავე ტექნოლოგიები ყველასთვის ხელმისაწვდომი, საიმედო და შთამაგონებელი გაგვეხადა.":
      "Our journey began with a simple idea — make advanced technology accessible, reliable, and inspiring for everyone.",
    "მძლავრი სმარტფონებიდან და  ლეპტოპებიდან დაწყებული, ჭკვიანი სახლის მოწყობილობებითა და ყოველდღიური აქსესუარებით დამთავრებული, ჩვენ ვცდილობთ შემოგთავაზოთ პროდუქტები, რომლებიც აერთიანებს თანამედროვე დიზაინს, ხანგრძლივად მუშაობას და მდგრად ხარისხს.":
      "From powerful smartphones and laptops to smart home devices and everyday accessories, we offer products that combine modern design, durability, and lasting quality.",
    "ონლაინ შოპინგის ხელახლა განსაზღვრის ხედვით დაარსებული ":
      "Founded with a vision to redefine online shopping, ",
    "გახდა სანდო ადგილი მომხმარებლებისთვის, რომლებიც აფასებენ ინოვაციას, ხარისხსა და დიზაინს. ":
      "became a trusted place for customers who value innovation, quality, and design. ",
    "ჩვენ გვჯერა, რომ მომავალი მათ ეკუთვნის, ვინც ტექნოლოგიას იყენებს — და ჩვენი მიზანია, რომ ეს მომავალი ყველასთვის ხელმისაწვდომი გავხადოთ.":
      "We believe the future belongs to those who use technology — and our goal is to make that future accessible to everyone.",
    "ჩვენი კოლექციის ყველა პროდუქტი — ჭკვიანი მოწყობილობებიდან და აქსესუარებიდან  დაწყებული თანამედროვე ცხოვრების წესისთვის აუცილებელი ნივთებით დამთავრებული — საგულდაგულოდ არის შერჩეული, რაც უზრუნველყოფს მუშაობას, საიმედოობას და ინოვაციურ დიზაინს.":
      "Every product in our collection — from smart devices and accessories to everyday essentials — is carefully selected for performance, reliability, and innovative design.",
    "ჩვენ ვთანამშრომლობთ წამყვან გლობალურ ბრენდებთან, ":
      "We partner with leading global brands ",
    "რომლებიც იზიარებენ ჩვენს გატაცებას ინოვაციებისა და მომხმარებელთა კმაყოფილების მიმართ.":
      "that share our passion for innovation and customer satisfaction.",
    "პროდუქტებს მიღმა, Tech Market წარმოადგენს მოაზროვნეების, შემქმნელებისა და ყოველდღიური მომხმარებლების საზოგადოებას, რომლებსაც სჯერათ,რომ ჩვენი ტექნოლოგიები ცხოვრებას გააუმჯობესებს.":
      "Beyond products, Tech Market is a community of thinkers, creators, and everyday users who believe technology improves life.",
    "ჩვენი გუნდი მუდმივად აუმჯობესებს მომხმარებლის გამოცდილებას სწრაფი მიწოდების, უსაფრთხო გადახდების და რეაგირებადი მხარდაჭერის შეთავაზებით.":
      "Our team continuously improves the customer experience with fast delivery, secure payments, and responsive support.",
    "Tech Market-ში ჩვენ მხოლოდ ტექნოლოგიებს არ ვყიდით — ჩვენ ადამიანებს უფრო ჭკვიანურ ცხოვრებასთან ვაკავშირებთ, შთაგონებასა და ინოვაციას ვაკავშირებთ.":
      "At Tech Market we don't just sell technology — we connect people to a smarter life, inspiration, and innovation.",
    "ისარგებლეთ ონლაინ შოპინგით ჩვენ ვებ-გვერდზე ან ესტუმრეთ ჩვენს ფილიალებს თბილისში, სადაც ჩვენი პროფესიონალი გუნდი დაგეხმარებათ საუკეთესო პროდუქტის არჩევაში.":
      "Shop online on our website or visit our Tbilisi stores where our professional team will help you choose the best product.",
    "მადლობა ჩვენს სპონსორებს ": "Thanks to our sponsors ",
    " რომლებიც მუდამ მხარს გვიჭერენ.": " who always support us.",
    "Tech Market წარმოადგენს თანამედროვე ონლაინ მაღაზიას, ": "Tech Market is a modern online store ",
    "სადაც შეგხვდებათ მაღალი ხარისხის ტექნიკა — ": "where you'll find high-quality tech — ",
    "ყურსასმენები, დინამიკები, ტელევიზორები და სხვა ": "headphones, speakers, TVs and more ",
    "სმარტ მოწყობილობები. ჩვენი მიზანია მომხმარებელს ": "smart devices. Our goal is to offer customers ",
    "შევთავაზოთ საუკეთესო ფასები, სწრაფი მიწოდება და ": "the best prices, fast delivery and ",
    "კომფორტული მომსახურება.": "comfortable service.",
    "გამოიწერეთ ბიულეტენი რომ არ გამოგეპაროთ სიახლეები ახალ პროდუქტებზე.": "Subscribe to the newsletter so you don't miss new product updates.",
  };

  Object.assign(DICT, ABOUT_LONG);

  const SORTED_KEYS = Object.keys(DICT).sort((a, b) => b.length - a.length);

  const textOriginals = new WeakMap();
  const attrOriginals = new Map();

  let currentLang = "ka";

  function translateString(text) {
    let result = text;
    for (const ka of SORTED_KEYS) {
      if (result.includes(ka)) {
        result = result.split(ka).join(DICT[ka]);
      }
    }
    return result;
  }

  function shouldSkipNode(node) {
    const parent = node.parentElement;
    if (!parent) return true;
    const tag = parent.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") return true;
    if (parent.closest("[data-i18n-ignore]")) return true;
    return !node.nodeValue.trim();
  }

  function captureTextNode(node) {
    if (!textOriginals.has(node)) {
      textOriginals.set(node, node.nodeValue);
    }
  }

  function captureAttributes(root) {
    const attrs = ["placeholder", "title", "aria-label"];
    root.querySelectorAll(attrs.map((a) => `[${a}]`).join(",")).forEach((el) => {
      if (!attrOriginals.has(el)) attrOriginals.set(el, {});
      const store = attrOriginals.get(el);
      attrs.forEach((attr) => {
        const val = el.getAttribute(attr);
        if (val && store[attr] === undefined) store[attr] = val;
      });
    });
  }

  function walkTextNodes(root, callback) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return shouldSkipNode(node)
          ? NodeFilter.FILTER_REJECT
          : NodeFilter.FILTER_ACCEPT;
      },
    });
    while (walker.nextNode()) {
      callback(walker.currentNode);
    }
  }

  function applyToTextNode(node) {
    captureTextNode(node);
    const original = textOriginals.get(node);
    node.nodeValue =
      currentLang === "en" ? translateString(original) : original;
  }

  function applyAttributes(root) {
    captureAttributes(root);

    const elements =
      root === document
        ? [...attrOriginals.keys()]
        : [...root.querySelectorAll("[placeholder], [title], [aria-label]")];

    elements.forEach((el) => {
      const store = attrOriginals.get(el);
      if (!store) return;
      Object.keys(store).forEach((attr) => {
        const original = store[attr];
        el.setAttribute(
          attr,
          currentLang === "en" ? translateString(original) : original
        );
      });
    });
  }

  function updateLanguageButton() {
    const btn = document.querySelector("#language-btn strong");
    const label = document.querySelector("#language-switcher .lang-label");
    const quickKa = document.getElementById("lang-quick-ka");

    if (btn) {
      btn.textContent = currentLang === "en" ? "English" : "ქართული";
    }
    if (label) {
      label.textContent =
        currentLang === "en" ? "ენა / Language" : "ენა";
    }
    if (quickKa) {
      quickKa.hidden = currentLang !== "en";
    }
    document.querySelectorAll(".lang-option").forEach((el) => {
      el.classList.toggle("active", el.dataset.lang === currentLang);
    });
  }

  function updateDocumentLang() {
    document.documentElement.lang = currentLang === "en" ? "en" : "ka";
    const titles = {
      ka: { index: "Tech Market", products: "პროდუქტების გვერდი" },
      en: { index: "Tech Market", products: "Products" },
    };
    const page = document.body.contains(document.getElementById("product-list"))
      ? "products"
      : "index";
    document.title = titles[currentLang][page];
  }

  function translatePage(lang) {
    const next = lang === "english" || lang === "en" ? "en" : "ka";
    currentLang = next;
    localStorage.setItem(STORAGE_KEY, next);

    walkTextNodes(document.body, applyToTextNode);
    applyAttributes(document);
    updateLanguageButton();
    updateDocumentLang();
  }

  function translateSubtree(root) {
    if (!root) return;
    walkTextNodes(root, applyToTextNode);
    captureAttributes(root);
    applyAttributes(root);
  }

  function init() {
    walkTextNodes(document.body, captureTextNode);
    captureAttributes(document);

    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en") {
      translatePage("english");
    } else {
      updateLanguageButton();
      updateDocumentLang();
    }
  }

  window.translatePage = translatePage;
  window.I18N = {
    get lang() {
      return currentLang;
    },
    translateSubtree,
    translateString,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
