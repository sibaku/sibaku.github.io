import { App } from "./graph.js";

function run(containerId, appContext) {
    const container = document.getElementById(containerId);


    const dataPaths = [
        {
            path: "./page_data/japanese/kanji_cooccurrence/graph_filtered_0_10.json",
            name: "Co-Occurrence >= 10",
        },
        {
            path: "./page_data/japanese/kanji_cooccurrence/graph_filtered_0_20.json",
            name: "Co-Occurrence >= 20",
        },
        {
            path: "./page_data/japanese/kanji_cooccurrence/graph_filtered_0_30.json",
            name: "Co-Occurrence >= 30",
        },
        {
            path: "./page_data/japanese/kanji_cooccurrence/graph_filtered_0_40.json",
            name: "Co-Occurrence >= 40",
        },
        {
            path: "./page_data/japanese/kanji_cooccurrence/filter_non_word_likes_graph_filtered_0_10.json",
            name: "Filtered Co-Occurrence >= 10",
        },
        {
            path: "./page_data/japanese/kanji_cooccurrence/filter_non_word_likes_graph_filtered_0_20.json",
            name: "Filtered Co-Occurrence >= 20",
        },
        {
            path: "./page_data/japanese/kanji_cooccurrence/filter_non_word_likes_graph_filtered_0_30.json",
            name: "Filtered Co-Occurrence >= 30",
        },
        {
            path: "./page_data/japanese/kanji_cooccurrence/filter_non_word_likes_graph_filtered_0_40.json",
            name: "Filtered Co-Occurrence >= 40",
        },
        {
            path: "./page_data/japanese/kanji_cooccurrence/graph_filtered_0_5.json",
            name: "(WARNING: LARGE) Co-Occurrence >= 5",
        },
        {
            path: "./page_data/japanese/kanji_cooccurrence/filter_non_word_likes_graph_filtered_0_5.json",
            name: "(WARNING: LARGE) Filtered Co-Occurrence >= 5",
        },

    ];

    // correct paths
    for (const p of dataPaths) {
        p.path = appContext.basePath + p.path;
    }
    const app = new App(container, {
        dataPaths,
        loadOnStart: 1,
    });
    app.onInit();
}

export {
    run
};