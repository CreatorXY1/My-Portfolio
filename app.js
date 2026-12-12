// Formspree endpoint for direct contact-form submissions.
const FORM_ENDPOINT = "https://formspree.io/f/mqpbanby";
const COUNTER_WORKSPACE = "page-views-for-counts";
const COUNTER_NAME = "page-views-for-counts";
const EMAIL = "jeffreyautentico7@gmail.com";
const BASE_TITLE = "Jeffrey L. Autentico | Junior Backend Developer";

const pages = [
  ["home", "⌂", "Home"],
  ["about", "☺", "About"],
  ["projects", "▣", "Projects"],
  ["skills", "✦", "Skills"],
  ["exp", "☰", "Experience"],
  ["contact", "✉", "Contact"]
];

const S = "assets/screens/";
const shots = [
  ["homepage", "Homepage", "Buyer-facing storefront with best sellers and verified local shops."],
  ["products", "Product listing", "Browsable catalog of products from local businesses."],
  ["order-details", "Order details", "Buyer view of an order and its status."],
  ["seller-orders", "Seller orders", "Sellers filter, confirm and track orders through delivery."],
  ["product-mgmt", "Product management", "Seller tools for managing listings and inventory."],
  ["hub-manager", "Store Hub (manager)", "Manager overview with compliance, staff, catalog sync and escrow state."],
  ["workforce", "Store Hub (workforce)", "Manage and invite staff for a business."],
  ["admin", "Admin", "Administration dashboard for the platform."]
];

const ICONS = {
  "TypeScript": "M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z",
  "JavaScript": "M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z",
  "Python": "M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0M8.762 1.755c.591 0 1.074.491 1.074 1.095 0 .601-.483 1.087-1.074 1.087A1.08 1.08 0 0 1 7.688 2.85c0-.604.48-1.095 1.074-1.095m9.656 4.364v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903zm-3.216 13.807a1.08 1.08 0 0 1 1.074 1.088c0 .604-.48 1.094-1.074 1.094-.592 0-1.075-.49-1.075-1.094 0-.601.483-1.088 1.075-1.088",
  "React": "M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z",
  "Vite": "M13.056 23.238a.57.57 0 0 1-1.02-.355v-5.202c0-.63-.512-1.143-1.144-1.143H5.148a.57.57 0 0 1-.464-.903l3.777-5.29c.54-.753 0-1.804-.93-1.804H.57a.574.574 0 0 1-.543-.746.6.6 0 0 1 .08-.157L5.008.78a.57.57 0 0 1 .467-.24h14.589a.57.57 0 0 1 .466.903l-3.778 5.29c-.54.755 0 1.806.93 1.806h5.745c.238 0 .424.138.513.322a.56.56 0 0 1-.063.603z",
  "HTML": "M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z",
  "CSS": "M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63",
  "Tailwind CSS": "M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z",
  "Node.js": "M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z",
  "Express.js": "M12.262 16.666h1.146l6.975-9.325H19.22zm9.778 1.441v.004l-4.334-5.706-.557.74 4.873 6.682H.945V4.173h9.505l5.026 6.7.574-.772-4.374-5.928h.003l-.719-.945H0v17.544h24zM10.917 8.705a3.8 3.8 0 0 0-1.292-1.183q-.796-.45-1.916-.45c-.746 0-1.37.14-1.906.424a3.76 3.76 0 0 0-1.31 1.12 4.9 4.9 0 0 0-.75 1.581 7.17 7.17 0 0 0 0 3.696c.148.567.402 1.101.75 1.573a3.5 3.5 0 0 0 1.31 1.066q.803.39 1.906.389 1.77 0 2.739-.868.966-.867 1.328-2.457h-1.139q-.271 1.084-.977 1.734-.704.651-1.952.65-.812 0-1.392-.342a3.1 3.1 0 0 1-.957-.869 3.5 3.5 0 0 1-.551-1.182 5 5 0 0 1-.17-1.133 9 9 0 0 0-.015-.286 4.5 4.5 0 0 1 .015-.829c.047-.418.147-.83.296-1.223A3.7 3.7 0 0 1 5.54 9.05a2.9 2.9 0 0 1 .922-.742q.541-.28 1.246-.28c.47 0 .869.093 1.23.28q.541.281.922.742.379.461.587 1.057t.225 1.246H5.625l.004.957h6.182a7.3 7.3 0 0 0-.18-1.924 4.9 4.9 0 0 0-.715-1.68z",
  "Socket.IO": "M11.9362.0137a12.1694 12.1694 0 00-2.9748.378C4.2816 1.5547.5678 5.7944.0918 10.6012c-.59 4.5488 1.7079 9.2856 5.6437 11.6345 3.8608 2.4179 9.0926 2.3199 12.8734-.223 3.3969-2.206 5.5118-6.2277 5.3858-10.2845-.058-4.0159-2.31-7.9167-5.7588-9.9796C16.354.5876 14.1431.0047 11.9362.0137zm-.063 1.696c4.9448-.007 9.7886 3.8137 10.2815 8.9245.945 5.6597-3.7528 11.4125-9.4875 11.5795-5.4538.544-10.7245-4.0798-10.8795-9.5566-.407-4.4338 2.5159-8.8346 6.6977-10.2995a9.1126 9.1126 0 013.3878-.647zm5.0908 3.2248c-2.6869 2.0849-5.2598 4.3078-7.8886 6.4567 1.2029.017 2.4118.016 3.6208.01 1.41-2.165 2.8589-4.3008 4.2678-6.4667zm-5.6647 7.6536c-1.41 2.166-2.86 4.3088-4.2699 6.4737 2.693-2.0799 5.2548-4.3198 7.9017-6.4557a255.4132 255.4132 0 00-3.6318-.018z",
  "PostgreSQL": "M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698z",
  "Neon": "M24 0V24l-9.365-8.045V24H0V0ZM2.942 21.087h8.751V9.563l9.365 8.204V2.919L2.942 2.914Z",
  "Redis": "M22.71 13.145c-1.66 2.092-3.452 4.483-7.038 4.483-3.203 0-4.397-2.825-4.48-5.12.701 1.484 2.073 2.685 4.214 2.63 4.117-.133 6.94-3.852 6.94-7.239 0-4.05-3.022-6.972-8.268-6.972-3.752 0-8.4 1.428-11.455 3.685C2.59 6.937 3.885 9.958 4.35 9.626c2.648-1.904 4.748-3.13 6.784-3.744C8.12 9.244.886 17.05 0 18.425c.1 1.261 1.66 4.648 2.424 4.648.232 0 .431-.133.664-.365a100.49 100.49 0 0 0 5.54-6.765c.222 3.104 1.748 6.898 6.014 6.898 3.819 0 7.604-2.756 9.33-8.965.2-.764-.73-1.361-1.261-.73zm-4.349-5.013c0 1.959-1.926 2.922-3.685 2.922-.941 0-1.664-.247-2.235-.568 1.051-1.592 2.092-3.225 3.21-4.973 1.972.334 2.71 1.43 2.71 2.619z",
  "Git": "M13.09 23.549a1.54 1.54 0 0 1-2.18 0L.451 13.089a1.54 1.54 0 0 1 0-2.179l7.191-7.19 2.733 2.733a1.85 1.85 0 0 0 .964 2.326v6.66a1.849 1.849 0 1 0 1.54 0V8.957l2.508 2.508a1.85 1.85 0 1 0 1.09-1.09l-2.634-2.634a1.85 1.85 0 0 0-2.378-2.377L8.73 2.63 10.91.451a1.54 1.54 0 0 1 2.179 0l10.459 10.46a1.54 1.54 0 0 1 0 2.179z",
  "GitHub": "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  "Claude": "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z",
  "GitHub Copilot": "M23.922 16.997C23.061 18.492 18.063 22.02 12 22.02 5.937 22.02.939 18.492.078 16.997A.641.641 0 0 1 0 16.741v-2.869a.883.883 0 0 1 .053-.22c.372-.935 1.347-2.292 2.605-2.656.167-.429.414-1.055.644-1.517a10.098 10.098 0 0 1-.052-1.086c0-1.331.282-2.499 1.132-3.368.397-.406.89-.717 1.474-.952C7.255 2.937 9.248 1.98 11.978 1.98c2.731 0 4.767.957 6.166 2.093.584.235 1.077.546 1.474.952.85.869 1.132 2.037 1.132 3.368 0 .368-.014.733-.052 1.086.23.462.477 1.088.644 1.517 1.258.364 2.233 1.721 2.605 2.656a.841.841 0 0 1 .053.22v2.869a.641.641 0 0 1-.078.256Zm-11.75-5.992h-.344a4.359 4.359 0 0 1-.355.508c-.77.947-1.918 1.492-3.508 1.492-1.725 0-2.989-.359-3.782-1.259a2.137 2.137 0 0 1-.085-.104L4 11.746v6.585c1.435.779 4.514 2.179 8 2.179 3.486 0 6.565-1.4 8-2.179v-6.585l-.098-.104s-.033.045-.085.104c-.793.9-2.057 1.259-3.782 1.259-1.59 0-2.738-.545-3.508-1.492a4.359 4.359 0 0 1-.355-.508Zm2.328 3.25c.549 0 1 .451 1 1v2c0 .549-.451 1-1 1-.549 0-1-.451-1-1v-2c0-.549.451-1 1-1Zm-5 0c.549 0 1 .451 1 1v2c0 .549-.451 1-1 1-.549 0-1-.451-1-1v-2c0-.549.451-1 1-1Zm3.313-6.185c.136 1.057.403 1.913.878 2.497.442.544 1.134.938 2.344.938 1.573 0 2.292-.337 2.657-.751.384-.435.558-1.15.558-2.361 0-1.14-.243-1.847-.705-2.319-.477-.488-1.319-.862-2.824-1.025-1.487-.161-2.192.138-2.533.529-.269.307-.437.808-.438 1.578v.021c0 .265.021.562.063.893Zm-1.626 0c.042-.331.063-.628.063-.894v-.02c-.001-.77-.169-1.271-.438-1.578-.341-.391-1.046-.69-2.533-.529-1.505.163-2.347.537-2.824 1.025-.462.472-.705 1.179-.705 2.319 0 1.211.175 1.926.558 2.361.365.414 1.084.751 2.657.751 1.21 0 1.902-.394 2.344-.938.475-.584.742-1.44.878-2.497Z",
  "Gemini": "M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81"
};

const vsIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 2 7 11 3 8 1.5 9.5 5.5 12l-4 2.5L3 16l4-3 10 9 4.5-2V4zm0 5.5v9L11 12z"/></svg>';

function marquee() {
  const items = [
    ...Object.entries(ICONS).map(
      ([n, p]) => `<div class="mq-i"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>${n}</div>`
    ),
    `<div class="mq-i">${vsIcon}VS Code</div>`
  ].join("");
  return `<div class="mq" aria-label="Technical stack"><div class="mq-t">${items}<span style="display:contents" aria-hidden="true">${items}</span></div></div>`;
}

function archDiagramSvg() {
  return `
    <svg class="arch-svg" viewBox="0 0 640 205" role="img" aria-label="TrustNest system architecture diagram">
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 1L10 5L0 9z" fill="#000"/>
        </marker>
      </defs>
      <rect x="18" y="22" width="160" height="58" fill="#fff" stroke="#000" stroke-width="2.5"/>
      <text x="98" y="47" text-anchor="middle" font-family="Courier New, monospace" font-size="12" font-weight="bold">Web Storefront</text>
      <text x="98" y="64" text-anchor="middle" font-family="Courier New, monospace" font-size="10">React + TypeScript</text>

      <rect x="18" y="118" width="160" height="58" fill="#fff" stroke="#000" stroke-width="2.5"/>
      <text x="98" y="143" text-anchor="middle" font-family="Courier New, monospace" font-size="12" font-weight="bold">Admin Desktop</text>
      <text x="98" y="160" text-anchor="middle" font-family="Courier New, monospace" font-size="10">Electron + Secure IPC</text>

      <rect x="240" y="54" width="170" height="94" fill="#ff3d6e" stroke="#000" stroke-width="2.5"/>
      <text x="325" y="84" text-anchor="middle" font-family="Courier New, monospace" font-size="12" font-weight="bold">Backend Server</text>
      <text x="325" y="102" text-anchor="middle" font-family="Courier New, monospace" font-size="10">Node.js + Express</text>
      <text x="325" y="118" text-anchor="middle" font-family="Courier New, monospace" font-size="10">REST API + RBAC</text>
      <text x="325" y="134" text-anchor="middle" font-family="Courier New, monospace" font-size="10">Socket.IO Events</text>

      <rect x="466" y="22" width="156" height="58" fill="#ffe24a" stroke="#000" stroke-width="2.5"/>
      <text x="544" y="47" text-anchor="middle" font-family="Courier New, monospace" font-size="12" font-weight="bold">PostgreSQL</text>
      <text x="544" y="64" text-anchor="middle" font-family="Courier New, monospace" font-size="10">Neon Serverless DB</text>

      <rect x="466" y="118" width="156" height="58" fill="#ffe24a" stroke="#000" stroke-width="2.5"/>
      <text x="544" y="143" text-anchor="middle" font-family="Courier New, monospace" font-size="12" font-weight="bold">Redis</text>
      <text x="544" y="160" text-anchor="middle" font-family="Courier New, monospace" font-size="10">Cache + Sessions</text>

      <line x1="178" y1="51" x2="236" y2="85" stroke="#000" stroke-width="2" marker-end="url(#arr)"/>
      <line x1="178" y1="147" x2="236" y2="115" stroke="#000" stroke-width="2" marker-end="url(#arr)"/>
      <line x1="410" y1="85" x2="462" y2="51" stroke="#000" stroke-width="2" marker-end="url(#arr)"/>
      <line x1="410" y1="115" x2="462" y2="147" stroke="#000" stroke-width="2" marker-end="url(#arr)"/>
    </svg>
  `;
}

function aiArchDiagramSvg() {
  return `
    <svg class="arch-svg" viewBox="0 0 640 215" role="img" aria-label="Interactive AI Development Team architecture diagram">
      <defs>
        <marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 1L10 5L0 9z" fill="#000"/>
        </marker>
      </defs>
      <rect x="16" y="74" width="136" height="64" fill="#fff" stroke="#000" stroke-width="2.5"/>
      <text x="84" y="100" text-anchor="middle" font-family="Courier New, monospace" font-size="11.5" font-weight="bold">Terminal CLI</text>
      <text x="84" y="117" text-anchor="middle" font-family="Courier New, monospace" font-size="9.5">Python Interactive</text>
      <text x="84" y="130" text-anchor="middle" font-family="Courier New, monospace" font-size="9.5">(Phase 2 Active)</text>

      <rect x="196" y="22" width="204" height="72" fill="#ff3d6e" stroke="#000" stroke-width="2.5"/>
      <text x="298" y="45" text-anchor="middle" font-family="Courier New, monospace" font-size="11.5" font-weight="bold">Team Mode</text>
      <text x="298" y="62" text-anchor="middle" font-family="Courier New, monospace" font-size="9.5">Project Manager Coordinator</text>
      <text x="298" y="77" text-anchor="middle" font-family="Courier New, monospace" font-size="9.5">Delegates to 9 Specialists</text>

      <rect x="196" y="118" width="204" height="72" fill="#fff" stroke="#000" stroke-width="2.5"/>
      <text x="298" y="142" text-anchor="middle" font-family="Courier New, monospace" font-size="11.5" font-weight="bold">Individual Agent Mode</text>
      <text x="298" y="159" text-anchor="middle" font-family="Courier New, monospace" font-size="9.5">Direct 1-on-1 Session</text>
      <text x="298" y="174" text-anchor="middle" font-family="Courier New, monospace" font-size="9.5">Isolated Contexts</text>

      <rect x="444" y="22" width="180" height="72" fill="#ffe24a" stroke="#000" stroke-width="2.5"/>
      <text x="534" y="47" text-anchor="middle" font-family="Courier New, monospace" font-size="11.5" font-weight="bold">NVIDIA Model API</text>
      <text x="534" y="64" text-anchor="middle" font-family="Courier New, monospace" font-size="9.5">Backend-Only Keys</text>
      <text x="534" y="79" text-anchor="middle" font-family="Courier New, monospace" font-size="9.5">Agents SDK Client</text>

      <rect x="444" y="118" width="180" height="72" fill="#ffe24a" stroke="#000" stroke-width="2.5"/>
      <text x="534" y="142" text-anchor="middle" font-family="Courier New, monospace" font-size="11.5" font-weight="bold">Security &amp; State</text>
      <text x="534" y="159" text-anchor="middle" font-family="Courier New, monospace" font-size="9.5">Workspace Guard + Approvals</text>
      <text x="534" y="174" text-anchor="middle" font-family="Courier New, monospace" font-size="9.5">Audit Logs + Sessions</text>

      <line x1="152" y1="95" x2="192" y2="62" stroke="#000" stroke-width="2" marker-end="url(#arr2)"/>
      <line x1="152" y1="117" x2="192" y2="150" stroke="#000" stroke-width="2" marker-end="url(#arr2)"/>
      <line x1="400" y1="58" x2="440" y2="58" stroke="#000" stroke-width="2" marker-end="url(#arr2)"/>
      <line x1="400" y1="154" x2="440" y2="154" stroke="#000" stroke-width="2" marker-end="url(#arr2)"/>
      <line x1="400" y1="138" x2="440" y2="75" stroke="#000" stroke-width="2" marker-end="url(#arr2)"/>
    </svg>
  `;
}

const bio = "I’m a fourth-year BSIT student at St. John Paul II College of Davao and Project Lead of TrustNest, a multi-role commerce platform built with React, TypeScript, Node.js, PostgreSQL and Redis, with real-time features through Socket.IO. I want to grow as a back-end developer, and I’m looking for a tech company for my 486-hour OJT in 2027.";

let xp = 0;
let activeProject = 0;
let proj = 0;
let aiTab = 0;
let sh = 0;

function pageFromHash() {
  const h = (location.hash || "#home").slice(1);
  return pages.some(p => p[0] === h) ? h : "home";
}

let cur = pageFromHash();
const $ = s => document.querySelector(s);

const view = {
  home: () => `
    <div class="two">
      <div>
        <span class="tag">486-hour OJT · 2027</span>
        <h1>Hi, I’m <em>Jeffrey</em>.<br>I build <em>reliable back ends</em>.</h1>
        <p class="lead">Junior Backend Developer and BSIT student in Davao City, looking for a tech company to train with.</p>
        <div class="btns">
          <a class="btn" href="#projects" data-go="projects">View projects</a>
          <a class="btn alt" href="assets/Jeffrey_L_Autentico_2027_OJT_Resume_Update.pdf" download>Download résumé</a>
          <a class="btn alt" href="#contact" data-go="contact">Contact me</a>
        </div>
      </div>
      <div class="card pc">
        <img class="ph" src="assets/profile.jpg" alt="Portrait of Jeffrey L. Autentico">
        <div>
          <h3>Quick info</h3>
          <p>
            <b style="color:#000">School:</b> St. John Paul II College of Davao<br>
            <b style="color:#000">Course:</b> BS Information Technology<br>
            <b style="color:#000">Location:</b> Davao City, Philippines<br>
            <b style="color:#000">Looking for:</b> OJT placement, 2027<br>
            <b style="color:#000">Languages:</b> English, Filipino
          </p>
        </div>
      </div>
    </div>
    ${marquee()}`,

  about: () => `
    <h2>About <em>me</em></h2>
    <div class="two">
      <div>
        <p class="lead">${bio}</p>
        <div class="btns">
          <a class="btn" href="#projects" data-go="projects">View projects</a>
          <a class="btn alt" href="assets/Jeffrey_L_Autentico_2027_OJT_Resume_Update.pdf" download>Download résumé</a>
          <a class="btn alt" href="#contact" data-go="contact">Contact me</a>
        </div>
      </div>
      <div class="card pc">
        <img class="ph" src="assets/profile.jpg" alt="Portrait of Jeffrey L. Autentico">
        <div>
          <h3>Quick facts</h3>
          <p>
            <b>Location:</b> Davao City, Davao del Sur, 8080<br>
            <b>Education:</b> BSIT, 4th year, expected 2027<br>
            <b>Languages:</b> English, Filipino<br>
            <b>Strengths:</b> Problem-solving, critical thinking, adaptability
          </p>
        </div>
      </div>
    </div>
    <div class="stats">
      <div><b>1</b><span>Platform built solo</span></div>
      <div><b>4</b><span>User portals in HET Portal</span></div>
      <div><b>12</b><span>Core skills</span></div>
    </div>
    <div class="cols more">
      <div class="card">
        <h3>What I’m looking for</h3>
        <p>A 486-hour OJT in 2027 with a software or web team, ideally on back-end work: APIs, databases and real-time features.</p>
      </div>
      <div class="card">
        <h3>Currently building</h3>
        <p><b>TrustNest:</b> Multi-role commerce platform with RBAC, order/inventory workflows, and escrow payment flows.</p>
        <p style="margin-top:6px"><b>AI Development Team (In Dev):</b> Local-first 10-agent Python developer team with workspace security and approvals.</p>
      </div>
    </div>`,

  projects: () => {
    const switcher = `
      <div class="proj-switch" role="tablist" aria-label="Select project">
        <button type="button" role="tab" aria-selected="${activeProject === 0}" class="${activeProject === 0 ? "on" : ""}" data-proj="0">
          TrustNest (HET Portal) <span class="status-pill">Live</span>
        </button>
        <button type="button" role="tab" aria-selected="${activeProject === 1}" class="${activeProject === 1 ? "on" : ""}" data-proj="1">
          Interactive AI Dev Team <span class="status-pill dev">In Development</span>
        </button>
      </div>`;

    if (activeProject === 1) {
      const aiTabs = `
        <div class="tabs" role="tablist" aria-label="AI Development Team views">
          <button type="button" role="tab" aria-selected="${aiTab === 0}" class="${aiTab === 0 ? "on" : ""}" data-aitab="0">Overview &amp; Roadmap</button>
          <button type="button" role="tab" aria-selected="${aiTab === 1}" class="${aiTab === 1 ? "on" : ""}" data-aitab="1">Architecture &amp; 10-Agent Team</button>
        </div>`;

      if (aiTab === 0) {
        return `
          <h2>Selected <em>projects</em></h2>
          ${switcher}
          ${aiTabs}
          <div class="two">
            <div class="card">
              <span class="tag">In Development · Phase 2</span>
              <h3>Interactive AI Development Team</h3>
              <p>A reusable, local-first multi-agent engineering system powered by Python and the NVIDIA API, designed with strict workspace security and explicit approval controls.</p>
              <ul style="margin-top:8px">
                <li><b>Team Mode:</b> Communicate with a Project Manager agent that delegates tasks to 9 specialist agents via <code>Agent.as_tool()</code>.</li>
                <li><b>Individual Agent Mode:</b> Chat directly with any of the 10 agents in isolated conversation contexts.</li>
                <li><b>Security Foundation:</b> Workspace path validation, protected-file checks, write/command approval gates, and metadata-only audit logs.</li>
              </ul>
              <div style="margin-top:10px">
                <span class="tag">Python</span>
                <span class="tag">NVIDIA API</span>
                <span class="tag">Agents SDK</span>
                <span class="tag">Multi-Agent</span>
              </div>
            </div>
            <div class="card">
              <h3>Current Progress &amp; Roadmap</h3>
              <ul>
                <li><b>Phase 0–1 (Engine):</b> Baseline preserved; core orchestration &amp; NVIDIA client refactoring underway.</li>
                <li><b>Phase 2 (Current — Terminal CLI):</b> Interactive terminal flow smoke-tested; 33 offline security, reliability &amp; interactive tests passing.</li>
                <li><b>Phase 3 (Planned — Desktop):</b> Windows Electron + React + TypeScript UI over a local Python HTTP/SSE API.</li>
                <li><b>Phase 4+ (Planned — Data):</b> PostgreSQL + Docker Compose persistence, SQLAlchemy/Alembic migrations, and backup/restore.</li>
              </ul>
              <div style="margin-top:10px">
                <span class="tag">Electron (Planned)</span>
                <span class="tag">PostgreSQL (Planned)</span>
                <span class="tag">Docker (Planned)</span>
              </div>
            </div>
          </div>`;
      }

      const agents = [
        ["1. Project Manager", "Plans & delegates tasks"],
        ["2. System Architect", "Boundaries & design"],
        ["3. Backend Developer", "APIs & business logic"],
        ["4. Frontend Developer", "UI & client behavior"],
        ["5. Database Engineer", "Schemas & migrations"],
        ["6. QA Engineer", "Test strategy & validation"],
        ["7. Security Engineer", "Threats & access controls"],
        ["8. Code Reviewer", "Quality & correctness"],
        ["9. DevOps Engineer", "Runtime & automation"],
        ["10. Technical Writer", "Docs & user guides"]
      ];

      return `
        <h2>Selected <em>projects</em></h2>
        ${switcher}
        ${aiTabs}
        <div class="two">
          <div class="card">
            <h3>Phase 2 Terminal Architecture</h3>
            <p>Decoupled Python AI engine keeping NVIDIA credentials backend-only, with explicit approval gates before file writes or project commands.</p>
            ${aiArchDiagramSvg()}
          </div>
          <div class="card">
            <h3>10-Agent Specialist Roster</h3>
            <p>Available in both manager-led Team Mode and direct Individual Agent Mode:</p>
            <div class="agent-grid">
              ${agents.map(a => `<div class="agent-chip"><b>${a[0]}</b>${a[1]}</div>`).join("")}
            </div>
          </div>
        </div>`;
    }

    const tabs = `
      <div class="tabs" role="tablist" aria-label="TrustNest views">
        <button type="button" role="tab" aria-selected="${proj === 0}" class="${proj === 0 ? "on" : ""}" data-p="0">Screenshots</button>
        <button type="button" role="tab" aria-selected="${proj === 1}" class="${proj === 1 ? "on" : ""}" data-p="1">Backend &amp; Architecture</button>
        <button type="button" role="tab" aria-selected="${proj === 2}" class="${proj === 2 ? "on" : ""}" data-p="2">Desktop &amp; Details</button>
      </div>`;

    if (proj === 0) {
      const s = shots[sh];
      const dots = shots.map((item, idx) =>
        `<button type="button" class="${idx === sh ? "on" : ""}" data-shot="${idx}" aria-label="View screenshot ${idx + 1}: ${item[1]}"></button>`
      ).join("");
      return `
        <h2>Selected <em>projects</em></h2>
        ${switcher}
        ${tabs}
        <div class="gal">
          <div>
            <div class="shot" data-zoom="${sh}" role="button" tabindex="0" aria-label="Zoom screenshot: ${s[1]}">
              <img src="${S + s[0]}.jpg" alt="HET Portal: ${s[1]}">
              <span class="shot-zoom-hint">Click to zoom</span>
            </div>
            <div class="ctrl">
              <button type="button" data-s="-1" aria-label="Previous screenshot">◀</button>
              <button type="button" data-s="1" aria-label="Next screenshot">▶</button>
              <span><b>${s[1]}</b> · ${sh + 1}/${shots.length}</span>
              <div class="gal-dots">${dots}</div>
            </div>
          </div>
          <div class="card">
            <h3>TrustNest (HET Portal: Home Essential &amp; Tools Portal)</h3>
            <p>${s[2]}</p>
            <p style="margin-top:8px">A multi-role marketplace with buyer, seller, store hub manager and admin experiences.</p>
            <div style="margin-top:8px">
              <span class="tag">Node.js + Express</span>
              <span class="tag">PostgreSQL</span>
              <span class="tag">Redis</span>
              <span class="tag">Socket.IO</span>
            </div>
            <div class="btns" style="margin-top:10px">
              <a class="btn" href="https://trustnest.me" target="_blank" rel="noopener">Live site</a>
              <a class="btn alt" href="https://github.com/CreatorXY1/trust-nest" target="_blank" rel="noopener">GitHub</a>
            </div>
          </div>
        </div>`;
    }

    if (proj === 1) {
      return `
        <h2>Selected <em>projects</em></h2>
        ${switcher}
        ${tabs}
        <div class="two">
          <div class="card">
            <h3>System Architecture</h3>
            <p>RESTful backend paired with real-time Socket.IO messaging, backed by Neon PostgreSQL and Redis.</p>
            ${archDiagramSvg()}
          </div>
          <div class="card">
            <h3>Backend Engineering Highlights</h3>
            <ul>
              <li><b>Role-Based Access Control:</b> Enforces separate permissions across Buyer, Seller, Hub Manager, and Admin portals.</li>
              <li><b>Order &amp; Escrow Workflows:</b> Tracks order lifecycle states from placement and seller confirmation through delivery and escrow release.</li>
              <li><b>PostgreSQL &amp; Redis:</b> Relational schema on Neon PostgreSQL with Redis for caching and session/state performance.</li>
              <li><b>Real-Time Messaging:</b> Socket.IO channels for live order status updates and buyer–seller communication.</li>
            </ul>
            <h3 style="margin-top:10px">Core Domain Entities</h3>
            <ul class="api-list">
              <li><code>users / roles</code> · auth, OTP &amp; RBAC</li>
              <li><code>stores / staff</code> · hub compliance &amp; invites</li>
              <li><code>products / orders / escrow</code> · inventory &amp; settlement</li>
            </ul>
          </div>
        </div>`;
    }

    return `
      <h2>Selected <em>projects</em></h2>
      ${switcher}
      ${tabs}
      <div class="two">
        <div class="card">
          <h3>TrustNest: Multi-Role Local Commerce Platform</h3>
          <p>Full-Stack Developer &amp; Project Lead on an ongoing platform that connects local businesses and buyers.</p>
          <ul style="margin-top:6px">
            <li>Buyer, seller, hub manager and administration experiences</li>
            <li>Authentication and role-based access control</li>
            <li>Order, inventory and payment/escrow flows</li>
            <li>Real-time updates and messaging with Socket.IO</li>
          </ul>
          <div class="btns" style="margin-top:10px">
            <a class="btn" href="https://trustnest.me" target="_blank" rel="noopener">Live site</a>
            <a class="btn alt" href="https://github.com/CreatorXY1/trust-nest" target="_blank" rel="noopener">GitHub</a>
          </div>
        </div>
        <div class="card">
          <h3>Admin Desktop Portal (Electron)</h3>
          <p>Dedicated desktop client built with Electron and React for platform administration.</p>
          <ul style="margin-top:6px">
            <li>Sign-in with OTP verification challenge</li>
            <li>Secure IPC bridge separating renderer UI from privileged actions</li>
            <li>Role-based moderation, compliance and escrow oversight</li>
          </ul>
          <div style="margin-top:10px">
            <span class="tag">Electron</span>
            <span class="tag">React</span>
            <span class="tag">TypeScript</span>
            <span class="tag">Secure IPC</span>
          </div>
        </div>
      </div>`;
  },

  skills: () => `
    <h2>Skills &amp; <em>tools</em></h2>
    <div class="cols">
      <div class="card skills-tech">
        <h3>Technical stack</h3>
        <div class="row"><b>Backend &amp; APIs:</b> Node.js, Express.js, REST APIs, Socket.IO, RBAC</div>
        <div class="row"><b>Databases &amp; Cache:</b> PostgreSQL, Neon, Redis</div>
        <div class="row"><b>Languages:</b> TypeScript, JavaScript, Python</div>
        <div class="row"><b>Frontend &amp; Desktop:</b> React, Vite, Electron, HTML, CSS, Tailwind CSS</div>
        <div class="row"><b>Tools:</b> Git, GitHub, VS Code</div>
        <div class="row"><b>AI-assisted dev:</b> Copilot, ChatGPT, Codex, Claude, Gemini, Kiro</div>
      </div>
      <div class="card">
        <h3>Engineering competencies</h3>
        ${[
          "API & Tool Integration",
          "Requirements Definition",
          "System Observation & Evaluation",
          "Technical Problem Identification",
          "Software Testing & Validation",
          "Implementation Review",
          "Technical Documentation",
          "Basic Deployment Configuration",
          "Product Planning",
          "UI/UX Evaluation",
          "Technical Coordination",
          "AI Agent Coordination"
        ].map(t => `<span class="tag">${t.replace(/&/g, "&amp;")}</span>`).join("")}
      </div>
    </div>
    ${marquee()}`,

  exp: () => {
    const a = [
      ["Marketplace platform", "Supports buyer and seller portals, product browsing, orders, messaging and escrow workflows end to end."],
      ["Admin desktop portal", "Built an Electron and React admin client with sign-in, OTP challenge, secure IPC and role-based administration views."]
    ];
    return `
      <h2>Experience &amp; <em>education</em></h2>
      <div class="two ex">
        <div class="card edu">
          <span class="tag">Education</span>
          <h3>BS Information Technology</h3>
          <p>St. John Paul II College of Davao<br>Davao City, Philippines<br><b>4th year · Expected 2027</b></p>
        </div>
        <div class="card">
          <span class="tag">Project experience</span>
          <h3>TrustNest (HET Portal)</h3>
          <p><b>Full-Stack Developer &amp; Project Lead</b> · April 2026 – Present<br>Sole developer of a multi-role local commerce platform.</p>
          <div class="acc">${a.map((x, i) => `<button type="button" class="${i === xp ? "on" : ""}" data-x="${i}" aria-expanded="${i === xp}">${i === xp ? "▼" : "▶"} ${x[0]}</button>`).join("")}</div>
          <p class="accp">${a[xp][1]}</p>
          <div class="tg">${["React", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Redis", "Socket.IO", "Electron"].map(k => `<span class="tag">${k}</span>`).join("")}</div>
          <div class="btns">
            <a class="btn" href="https://trustnest.me" target="_blank" rel="noopener">Live site</a>
            <a class="btn alt" href="https://github.com/CreatorXY1/trust-nest" target="_blank" rel="noopener">GitHub</a>
            <a class="btn alt" href="#projects" data-go="projects">Screenshots</a>
          </div>
        </div>
      </div>
      <div class="card cta">
        <b>Looking for a 486-hour OJT in 2027.</b>
        <a class="btn alt" href="assets/Jeffrey_L_Autentico_2027_OJT_Resume_Update.pdf" download>Download résumé</a>
        <a class="btn" href="#contact" data-go="contact">Contact me</a>
      </div>`;
  },

  contact: () => `
    <h2>Let’s <em>talk</em></h2>
    <div class="two">
      <form id="f">
        <input name="name" placeholder="Your name" required>
        <input name="email" type="email" placeholder="Your email" required>
        <textarea name="message" rows="4" placeholder="Message or OJT opportunity" required></textarea>
        <button class="btn" id="sendBtn" type="submit">Send message</button>
        <div id="msg" role="status" aria-live="polite"></div>
        <button class="btn alt" type="button" data-copy-message hidden>Copy message</button>
      </form>
      <div class="card">
        <h3>Direct contact</h3>
        <p>
          <b>Email:</b> <a href="mailto:${EMAIL}">${EMAIL}</a>
          <button class="copy-inline" type="button" data-copy-email>Copy</button><br>
          <b>Phone:</b> 0945 127 4919<br>
          <b>Location:</b> Davao City, Philippines 8080
        </p>
        <div class="links">
          <a class="tag" href="https://github.com/CreatorXY1" target="_blank" rel="noopener">GitHub</a>
          <a class="tag" href="https://www.linkedin.com/in/jeffrey-autentico-4b3454257" target="_blank" rel="noopener">LinkedIn</a>
          <a class="tag" href="https://www.facebook.com/jeffreyautentico01" target="_blank" rel="noopener">Facebook</a>
        </div>
      </div>
    </div>`
};

function render() {
  const pageMeta = pages.find(p => p[0] === cur);
  document.title = cur === "home" ? BASE_TITLE : `${pageMeta[2]} | Jeffrey L. Autentico`;

  $("#menu").innerHTML = pages.map(p =>
    `<button type="button" class="${p[0] === cur ? "on" : ""}" data-go="${p[0]}"${p[0] === cur ? ' aria-current="page"' : ""}>${p[1]} <span>${p[2]}</span></button>`
  ).join("");

  $("#topnav").innerHTML = pages.map(p =>
    `<a href="#${p[0]}" data-go="${p[0]}" class="${p[0] === cur ? "on" : ""}"${p[0] === cur ? ' aria-current="page"' : ""}>${p[2]}</a>`
  ).join("");

  $("#main").innerHTML = `<div class="page">${view[cur]()}</div>`;
  $("#main").scrollTop = 0;

  const f = $("#f");
  if (f) f.onsubmit = send;
}

function navigate(target, push = true) {
  if (!pages.some(p => p[0] === target)) target = "home";
  if (target === cur && push) return;
  cur = target;
  if (push) {
    try {
      history.pushState({ page: cur }, "", "#" + cur);
    } catch (_) {
      try {
        location.hash = cur;
      } catch (__) {}
    }
  }
  render();
}

async function send(e) {
  e.preventDefault();
  const f = e.target;
  const m = $("#msg");
  const d = Object.fromEntries(new FormData(f));
  const subject = "Portfolio message from " + d.name;
  const body = d.message + "\n\n" + d.name + " (" + d.email + ")";

  if (!FORM_ENDPOINT) {
    m.className = "info";
    m.textContent = "Your email app should open with a prepared draft. Press Send in that app to deliver the message. This website cannot confirm email delivery.";
    f.querySelector("[data-copy-message]").hidden = false;
    f.dataset.mailText = "To: " + EMAIL + "\nSubject: " + subject + "\n\n" + body;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return;
  }

  const btn = $("#sendBtn");
  btn.disabled = true;
  btn.textContent = "Sending…";
  m.className = "";
  m.textContent = "";
  try {
    const r = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(f)
    });
    if (r.ok) {
      f.reset();
      m.className = "success";
      m.textContent = "Message sent successfully. Thank you!";
      f.querySelector("[data-copy-message]").hidden = true;
    } else {
      throw new Error("Form submission failed.");
    }
  } catch (_) {
    m.className = "error";
    m.textContent = "Could not send the message. Please try again or email me directly.";
  } finally {
    btn.disabled = false;
    btn.textContent = "Send message";
  }
}

const menuButton = $("#menu-toggle");
const navPanel = $("#nav-panel");
const navBackdrop = $(".nav-backdrop");
const drawerMedia = window.matchMedia("(orientation: portrait) and (max-width: 820px), (orientation: portrait) and (pointer: coarse)");
let drawerOpen = false;

function setDrawerOpen(open, restoreFocus = false) {
  drawerOpen = Boolean(open && drawerMedia.matches);
  document.documentElement.classList.toggle("menu-open", drawerOpen);
  document.body.classList.toggle("menu-open", drawerOpen);
  menuButton.setAttribute("aria-expanded", String(drawerOpen));
  menuButton.setAttribute("aria-label", drawerOpen ? "Close navigation menu" : "Open navigation menu");
  navPanel.setAttribute("aria-hidden", String(drawerMedia.matches && !drawerOpen));
  navBackdrop.setAttribute("aria-hidden", String(!drawerOpen));

  if (drawerOpen) {
    const firstLink = navPanel.querySelector(".menu button");
    if (firstLink) firstLink.focus();
  } else if (restoreFocus) {
    menuButton.focus();
  }
}

const lightbox = $("#lightbox");
const lightboxImg = $("#lightbox-img");
const lightboxTitle = $("#lightbox-title");
let lastFocusedBeforeLightbox = null;

function openLightbox(index) {
  const s = shots[index];
  if (!s) return;
  lastFocusedBeforeLightbox = document.activeElement;
  lightboxImg.src = S + s[0] + ".jpg";
  lightboxImg.alt = "HET Portal: " + s[1];
  lightboxTitle.textContent = `${s[1]} — ${s[2]}`;
  lightbox.hidden = false;
  $("#lightbox-close").focus();
}

function closeLightbox() {
  if (lightbox.hidden) return;
  lightbox.hidden = true;
  lightboxImg.src = "";
  if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === "function") {
    lastFocusedBeforeLightbox.focus();
  }
}

setDrawerOpen(false);
const syncDrawerMode = () => setDrawerOpen(drawerOpen && drawerMedia.matches);
window.addEventListener("resize", syncDrawerMode);
window.addEventListener("orientationchange", syncDrawerMode);

window.addEventListener("popstate", () => {
  cur = pageFromHash();
  render();
});

window.addEventListener("hashchange", () => {
  const next = pageFromHash();
  if (next !== cur) {
    cur = next;
    render();
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if (!lightbox.hidden) {
      closeLightbox();
      return;
    }
    if (drawerOpen) {
      setDrawerOpen(false, true);
      return;
    }
  }

  const tag = document.activeElement && document.activeElement.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA") return;

  if (cur === "projects" && activeProject === 0 && proj === 0 && lightbox.hidden) {
    if (e.key === "ArrowLeft") {
      sh = (sh - 1 + shots.length) % shots.length;
      render();
    } else if (e.key === "ArrowRight") {
      sh = (sh + 1) % shots.length;
      render();
    }
  }

  if ((e.key === "Enter" || e.key === " ") && document.activeElement && document.activeElement.dataset.zoom !== undefined) {
    e.preventDefault();
    openLightbox(+document.activeElement.dataset.zoom);
  }
});

document.addEventListener("click", async e => {
  if (e.target.closest("#lightbox-close") || e.target === lightbox) {
    closeLightbox();
    return;
  }

  const zoom = e.target.closest("[data-zoom]");
  if (zoom) {
    openLightbox(+zoom.dataset.zoom);
    return;
  }

  const toggle = e.target.closest("#menu-toggle");
  if (toggle) {
    setDrawerOpen(!drawerOpen, drawerOpen);
    return;
  }

  if (drawerOpen && !navPanel.contains(e.target)) {
    const clickedBackdrop = e.target.closest(".nav-backdrop");
    setDrawerOpen(false);
    if (clickedBackdrop) return;
  }

  const copyEmail = e.target.closest("[data-copy-email]");
  if (copyEmail) {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyEmail.textContent = "Copied!";
      setTimeout(() => {
        copyEmail.textContent = "Copy";
      }, 1800);
    } catch (_) {
      copyEmail.textContent = "Failed";
    }
    return;
  }

  const copy = e.target.closest("[data-copy-message]");
  if (copy) {
    const f = $("#f");
    const m = $("#msg");
    const text = f.dataset.mailText || "";
    try {
      await navigator.clipboard.writeText(text);
      m.className = "success";
      m.textContent = "Message copied. Paste it into your email app and press Send.";
    } catch (_) {
      m.className = "error";
      m.textContent = "Clipboard access was unavailable. Please email me directly.";
    }
    return;
  }

  const g = e.target.closest("[data-go]");
  const projBtn = e.target.closest("[data-proj]");
  const aiTabBtn = e.target.closest("[data-aitab]");
  const p = e.target.closest("[data-p]");
  const s = e.target.closest("[data-s]");
  const shotDot = e.target.closest("[data-shot]");
  const x = e.target.closest("[data-x]");

  if (g) {
    e.preventDefault();
    setDrawerOpen(false);
    navigate(g.dataset.go, true);
  } else if (projBtn) {
    activeProject = +projBtn.dataset.proj;
    render();
  } else if (aiTabBtn) {
    aiTab = +aiTabBtn.dataset.aitab;
    render();
  } else if (p) {
    proj = +p.dataset.p;
    render();
  } else if (x) {
    xp = +x.dataset.x;
    render();
  } else if (s) {
    sh = (sh + +s.dataset.s + shots.length) % shots.length;
    render();
  } else if (shotDot) {
    sh = +shotDot.dataset.shot;
    render();
  }
});

render();

async function requestCounter(endpoint) {
  const base = "https://api.counterapi.dev/v2/" +
    encodeURIComponent(COUNTER_WORKSPACE) + "/" +
    encodeURIComponent(COUNTER_NAME);
  const path = endpoint ? "/" + endpoint : "";
  const cacheBust = endpoint === "up" ? "" : "?t=" + Date.now();
  const response = await fetch(base + path + cacheBust, { cache: "no-store" });
  const result = await response.json();
  if (!response.ok) {
    const error = new Error(result && result.message ? result.message : "CounterAPI request failed.");
    error.status = response.status;
    throw error;
  }
  return result;
}

async function loadVisitCount() {
  const wrap = document.getElementById("visit-wrap");
  const count = document.getElementById("visit-count");
  if (COUNTER_WORKSPACE === "YOUR_COUNTERAPI_WORKSPACE") {
    count.textContent = "Set up CounterAPI";
    return;
  }

  try {
    const increment = await requestCounter("up");
    const incrementValue = increment && increment.data && increment.data.up_count;
    if (!Number.isSafeInteger(incrementValue) || incrementValue < 0) {
      throw new Error("CounterAPI returned an invalid page-view count.");
    }
    try {
      const current = await requestCounter("");
      const value = current && current.data && current.data.up_count;
      if (!Number.isSafeInteger(value) || value < 0) {
        throw new Error("CounterAPI returned an invalid current page-view count.");
      }
      count.textContent = value.toLocaleString();
    } catch (error) {
      console.warn("Could not refresh the current page-view total; using the successful increment response.", error);
      count.textContent = incrementValue.toLocaleString();
    }
  } catch (error) {
    console.warn("Could not load the portfolio page-view count:", error);
    const status = error && (error.status || (error.response && error.response.status));
    if (Number(status) === 404) {
      count.textContent = "Not configured";
    } else if (wrap) {
      wrap.hidden = true;
    }
  }
}

loadVisitCount();
