
async function extract() {

    const refs = document.querySelectorAll("a.ref");

    for (const ref of refs) {
        const response = await fetch(ref.href);
        const html = await response.text();

        const template = document.createElement("template");
        template.innerHTML = html;

        // ポップアップ用のコンテナ
        const wrapper = document.createElement("span");
        wrapper.className = "ref-container";

        // 参照先の内容を格納
        const popup = document.createElement("span");
        popup.className = "ref-popup";
        popup.append(template.content);

        // 元のリンクを保持
        wrapper.append(ref.cloneNode(true));
        wrapper.append(popup);

        ref.replaceWith(wrapper);
    }
}

async function main() {
    await extract();

    await MathJax.startup.promise;
    await MathJax.typesetPromise();
}

main();
