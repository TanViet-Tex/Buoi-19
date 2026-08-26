const BASE_URL = `http://localhost:3000`;

const searchProducts = async (name = "", minPrice = "", maxPrice = "") => {
    const response = await fetch(`${BASE_URL}/products?name_like=${name}&price_gte=${minPrice}&price_lte=${maxPrice}`);
    if (!response.ok) {
        throw new Error("Lỗi khi lọc sản phẩm");
    }
    const data = await response.json();
    console.log(`--- Kết quả lọc (Tên: "${name}", Giá: ${minPrice || 0} - ${maxPrice || 'ngưỡng trên'}) ---`);
    console.log(data);
    return data;
};
searchProducts("Sản phẩm", 100, 2000);