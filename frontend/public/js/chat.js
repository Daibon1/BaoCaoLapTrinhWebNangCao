import * as Popper from 'https://cdn.jsdelivr.net/npm/@popperjs/core@^2/dist/esm/index.js'
const upload = new FileUploadWithPreview.FileUploadWithPreview('upload-images',{
    multiple:true,
    accept:'image/*',
    maxFileCount:5
});
const formChat = document.querySelector(".chat .inner-form");
if (formChat) {
    // console.log(formChat);
    formChat.addEventListener("submit", (e) => {
        clearTimeout(timeOut);
        socket.emit("CLIENT_SEND_TYPING", "hide");
        e.preventDefault();
        const content = e.target.elements.content.value;
        const images = upload.cachedFileArray;
        // console.log(images);
        if (content || images.length > 0) {
            socket.emit("CLIENT_SEND_MESSAGE", {
                content:content,
                images:images
            });
            e.target.elements.content.value = "";
            upload.resetPreviewPanel(); // clear all selected images
        }
    })
}
// scroll buttom
const chatBody = document.querySelector(".chat .inner-body");
const scrollChatToBottom = () => {
    if (chatBody) {
        chatBody.scrollTop = chatBody.scrollHeight;
    }
}
requestAnimationFrame(scrollChatToBottom);
window.addEventListener("load", scrollChatToBottom);
// end scroll buttom
socket.on("SERVER_RETURN_MESSAGE", (data) => {
    // console.log(data);
    const body = document.querySelector(".chat .inner-body");
    const div = document.createElement("div");
    const boxTyping = document.querySelector(".chat .inner-list-typing");
    const id = document.querySelector("[my-id]").getAttribute("my-id");
    div.classList.add(data.userId === id ? "inner-outgoing" : "inner-incomeing");
    let html = "";
    let htmlContent = "";
    let htmlImages = "";
    if (data.userId !== id) {
        html = `
            <div class="inner-name">${data.fullName}</div>
        `
    }
    if(data.content){
        htmlContent = `
            <div class="inner-content">
                ${data.content}
            </div>
        `
    }
    if(data.images.length>0 ){
        htmlImages+=`<div class="inner-images">`
        for (const link of data.images){
            htmlImages+=`<img src=${link}>`
        }
        htmlImages+=`</div>`
    }
    // <div class="inner-images">
    //     <img src="http://res.cloudinary.com/dkqddoglk/image/upload/v1784844185/prrwf23oebr85dkob5ur.jpg">
    //     <img src="http://res.cloudinary.com/dkqddoglk/image/upload/v1784844186/z7el5zmdvasdgqim13zf.png">
    // </div>
    div.innerHTML = `
        ${html}
        ${htmlContent}
        ${htmlImages}
    `
    body.insertBefore(div, boxTyping);
    scrollChatToBottom();
    const gallery = new Viewer(div);
})
// popper
const buttonIcon = document.querySelector("[button-icon]");
if (buttonIcon) {
    const tooltip = document.querySelector('.tooltip');
    Popper.createPopper(buttonIcon, tooltip);
    buttonIcon.onclick = () => {
        tooltip.classList.toggle('shown')
    }
}
// end popper pupup
// show typing
var timeOut;
const showTyping = () => {
    socket.emit("CLIENT_SEND_TYPING", "show");
        clearTimeout(timeOut);
        timeOut = setTimeout(() => {
            socket.emit("CLIENT_SEND_TYPING", "hide");
        }, 3000);
}
// end show typing
// emoji-picker-click to input
const emojiPicker = document.querySelector("emoji-picker");
if (emojiPicker) {
    const inputChat = document.querySelector(".chat .inner-form input[name='content']");
    // console.log(inputChat);
    emojiPicker.addEventListener("emoji-click", (event) => {
        const icon = event.detail.unicode;
        inputChat.value += icon;
        const length = inputChat.value.length;
        inputChat.setSelectionRange(length, length);
        inputChat.focus();
        showTyping();
        //giup cho an icon cũng có typing
    })
    // input key up
    inputChat.addEventListener("keyup", (e) => {
        showTyping();
    })
    // end input key up
}
// end emoji-picker-click

// Server return typing
const listTyping = document.querySelector(".chat .inner-list-typing");
if (listTyping) {
    socket.on("SERVER_RETURN_TYPING", (data) => {
        if (data.type == "show") {
            const body = document.querySelector(".chat .inner-body");
            const exitsBoxTyping = listTyping.querySelector(`[user-id='${data.userId}']`);
            if (!exitsBoxTyping) {
                const div = document.createElement("div");
                div.classList.add("box-typing");
                div.setAttribute("user-id", data.userId);
                let html = "";
                html = `
                    <div class="inner-name">${data.fullName}</div>
                    <div class="inner-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                `
                div.innerHTML = html;
                listTyping.appendChild(div);
                body.scrollTop = body.scrollHeight;
            }
        } else if (data.type == "hide") {
            const div = listTyping.querySelector(`[user-id='${data.userId}']`);
            // console.log("hide");
            if (div) {
                listTyping.removeChild(div);
            }
        }
    })
}
// end Server return typing
// preview full image
const bodyPreviewImages = document.querySelector(".chat .inner-body");
if(bodyPreviewImages){
    const gallery = new Viewer(bodyPreviewImages);
}
// end preview full image
