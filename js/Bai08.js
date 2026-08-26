
const getUserWithPosts = async (userId) => {
    try {
        const userRes = await fetch(`${BASE_URL}/User/${userId}`);
        if (!userRes.ok) throw new Error("Lỗi lấy User");
        const user = await userRes.json();

        const postsRes = await fetch(`${BASE_URL}/posts?userId=${userId}`);
        const posts = postsRes.ok ? await postsRes.json() : [];

        const result = { user, posts };
        console.log("--- BÀI 8 ---", result);
        return result;
    } catch (error) {
        console.error("Lỗi Bài 8:", error.message);
    }
};

getUserWithPosts(1);