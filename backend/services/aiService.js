const OpenAI = require("openai");

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

async function askAI(question, chunks) {
    const context = chunks.join("\n\n").substring(0, 12000);

    const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            {
                role: "system",
                content: `
Answer ONLY using the provided document context.
If the answer is not found, say:
"Information not found in document."

Context:
${context}
                `
            },
            {
                role: "user",
                content: question
            }
        ]
    });

    return response.choices[0].message.content;
}

module.exports = {
    askAI
};