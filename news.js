import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.NEWS_API_KEY;
const country = "in"; // India
const category = "technology";

async function getNews() {
    try {
        const url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${apiKey}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Failed to fetch news");
        }

        const data = await response.json();

        console.log("\n📰 TOP TECHNOLOGY NEWS\n");

        data.articles.slice(0, 5).forEach((article, index) => {
            console.log(`🟢 ${index + 1}. ${article.title}`);
            console.log(`   Source: ${article.source.name}`);
            console.log(`   Description: ${article.description}\n`);
        });

    } catch (error) {
        console.error("❌ Error:", error.message);
    }
}

getNews();
