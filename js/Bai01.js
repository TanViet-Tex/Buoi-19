const BASE_URL = `http://localhost:3000`;
const getAllProducts = async () => {
    const response = await fetch(`${BASE_URL}/products`);

    if (!response.ok) {
        throw new Error("Lỗi rồi");
    }

    const data = await response.json();

    console.log(data);
};
getAllProducts();

