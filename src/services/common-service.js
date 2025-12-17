import axios from "axios";

const baseUrl = "https://dummyjson.com";


export async function getAppProducts() {
    return await axios({
        method: 'GET',
        url: `${baseUrl}/products`
    });
}