const safeFetch = async (url) => {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Lỗi HTTP! Trạng thái: ${response.status}`);
        }
        const data = await response.json();
        console.log("Dữ liệu nhận được:", data);
        return data;
    } catch (error) {

        console.error("Có lỗi xảy ra:", error.message);
        return null;
    }
}

safeFetch("http://localhost:3000/products/9999");
safeFetch("http://localhost:9999/products");