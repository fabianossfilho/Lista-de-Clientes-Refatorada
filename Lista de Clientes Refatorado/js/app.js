import { getAPIexterna, addCliente } from "./utils.js";

const init = () => {
    getAPIexterna();
    addCliente();
};

document.addEventListener("DOMContentLoaded", init);
