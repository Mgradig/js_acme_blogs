// Michael Gradig
// Final Project 


// Function 1 createElemWithText
const createElemWithText = (
    tagName = "p",
    text = "",
    className
) => {
    const element = document.createElement(tagName);
    element.textContent = text;

    if (className) {
        element.className = className;
    }

    return element;
};

// Function 2 createSelectOptions
const createSelectOptions = (users) => {
    if (!users) return;

    return users.map(user => {
        const option = document.createElement("option");
        option.value = user.id;
        option.textContent = user.name;
        return option;
    });
};

// Function 3 toggleCommentSection
const toggleCommentSection = (postId) => {
    if (!postId) return;

    const section = document.querySelector(
        `section[data-post-id="${postId}"]`
    );

    if (!section) return null;

    section.classList.toggle("hide");

    return section;
};

// Function 4 toggleCommentButton
const toggleCommentButton = (postId) => {
    if (!postId) return;

    const button = document.querySelector(
        `button[data-post-id="${postId}"]`
    );

    if (!button) return null;

    button.textContent =
        button.textContent === "Show Comments"
            ? "Hide Comments"
            : "Show Comments";

    return button;
};

// Function 5 deleteChildElements
const deleteChildElements = (parentElement) => {
    if (!(parentElement instanceof HTMLElement)) return;

    let child = parentElement.lastElementChild;

    while (child) {
        parentElement.removeChild(child);
        child = parentElement.lastElementChild;
    }

    return parentElement;
};

// Function 6 addButtonListeners
const addButtonListeners = () => {
    const buttons = document.querySelectorAll("main button");

    buttons.forEach(button => {
        const postId = button.dataset.postId;

        if (postId) {
            button.addEventListener("click", (event) => {
                toggleComments(event, postId);
            });
        }
    });

    return buttons;
};

// Function 7 removeButtonListeners
const removeButtonListeners = () => {
    const buttons = document.querySelectorAll("main button");

    buttons.forEach(button => {
        const postId = button.dataset.postId;

        if (postId) {
            button.removeEventListener("click", toggleComments);
        }
    });

    return buttons;
};

// Function 8 createComments
const createComments = (comments) => {
    if (!comments) return;

    const fragment = document.createDocumentFragment();

    comments.forEach(comment => {
        const article = document.createElement("article");

        const heading =
            createElemWithText("h3", comment.name);

        const body =
            createElemWithText("p", comment.body);

        const email =
            createElemWithText(
                "p",
                `From: ${comment.email}`
            );

        article.append(heading, body, email);
        fragment.append(article);
    });

    return fragment;
};

// Function 9 populateSelectMenu
const populateSelectMenu = (users) => {
    if (!users) return;

    const selectMenu =
        document.querySelector("#selectMenu");

    const options =
        createSelectOptions(users);

    options.forEach(option => {
        selectMenu.append(option);
    });

    return selectMenu;
};

// Function 10 getUsers
const getUsers = async () => {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        return await response.json();
    } catch (err) {
        console.error(err);
    }
};

// Function 11 getUserPosts
const getUserPosts = async (userId) => {
    if (!userId) return;

    try {
        const response = await fetch(
            `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
        );

        const data = await response.json();

        return data;
    } catch (err) {
        console.error(err);
    }
};

// Function 12 getUser
const getUser = async (userId) => {
    if (!userId) return;

    try {
        const response = await fetch(
            `https://jsonplaceholder.typicode.com/users/${userId}`
        );

        return await response.json();
    } catch (err) {
        console.error(err);
    }
};

// Function 13 getPostComments
const getPostComments = async (postId) => {
    if (!postId) return;

    try {
        const response = await fetch(
            `https://jsonplaceholder.typicode.com/comments?postId=${postId}`
        );

        return await response.json();
    } catch (err) {
        console.error(err);
    }
};

// Function 14 displayComments
const displayComments = async (postId) => {
    if (!postId) return;

    const section =
        document.createElement("section");

    section.dataset.postId = postId;

    section.classList.add("comments");
    section.classList.add("hide");

    const comments =
        await getPostComments(postId);

    const fragment =
        createComments(comments);

    section.append(fragment);

    return section;
};

// Function 15 createPosts
const createPosts = async (posts) => {
    if (!posts) return;

    const fragment =
        document.createDocumentFragment();

    for (const post of posts) {

        const article =
            document.createElement("article");

        const title =
            createElemWithText("h2", post.title);

        const body =
            createElemWithText("p", post.body);

        const postIdText =
            createElemWithText(
                "p",
                `Post ID: ${post.id}`
            );

        const author =
            await getUser(post.userId);

        const authorInfo =
            createElemWithText(
                "p",
                `Author: ${author.name} with ${author.company.name}`
            );

        const catchPhrase =
            createElemWithText(
                "p",
                author.company.catchPhrase
            );

        const button =
            createElemWithText(
                "button",
                "Show Comments"
            );

        button.dataset.postId = post.id;

        const section =
            await displayComments(post.id);

        article.append(
            title,
            body,
            postIdText,
            authorInfo,
            catchPhrase,
            button,
            section
        );

        fragment.append(article);
    }

    return fragment;
};

// Function 16 displayPosts
const displayPosts = async (posts) => {

    const main =
        document.querySelector("main");

    const element = posts
        ? await createPosts(posts)
        : createElemWithText(
            "p",
            "Select an Employee to display their posts.",
            "default-text"
        );

    main.append(element);

    return element;
};

// Function 17 toggleComments
const toggleComments = (
    event,
    postId
) => {

    if (!event || !postId) return;

    event.target.listener = true;

    const section =
        toggleCommentSection(postId);

    const button =
        toggleCommentButton(postId);

    return [section, button];
};

// Function 18 refreshPosts
const refreshPosts = async (posts) => {

    if (!posts) return;

    const removeButtons =
        removeButtonListeners();

    const mainElement =
        document.querySelector("main");

    const main =
        deleteChildElements(mainElement);

    const fragment =
        await displayPosts(posts);

    const addButtons =
        addButtonListeners();

    return [
        removeButtons,
        main,
        fragment,
        addButtons
    ];
};

// Function 19 selectMenuChangeEventHandler   -----  Really does not want to work
const selectMenuChangeEventHandler = async (event) => {

    if (!event) return;

    event.target.disabled = true;

    const userId = event.target.value || 1;

    const posts = await getUserPosts(userId);

    const refreshPostsArray =
        await refreshPosts(posts);

    event.target.disabled = false;

    return [
        userId,
        posts,
        refreshPostsArray
    ];
};

// Function 20 initPage
const initPage = async () => {

    const users =
        await getUsers();

    const select =
        populateSelectMenu(users);

    return [users, select];
};

// Function 21 initApp
const initApp = () => {

    initPage();

    const selectMenu =
        document.querySelector("#selectMenu");

    selectMenu.addEventListener(
        "change",
        selectMenuChangeEventHandler
    );
};

document.addEventListener(
    "DOMContentLoaded",
    initApp
);