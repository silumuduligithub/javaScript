let paragraphdata = null;
let paragraphContainer =null;
const editPara = () => {
    paragraphdata = document.getElementById('para');
    paragraphContainer = document.getElementById('paragraph-container')
    paragraphContainer.removeChild(paragraphdata)
        const inputTag = `
        <div id="text-ara">
            <textarea id="input-field">${paragraphdata.innerText}</textarea>
            <div id="btn-container">
                <button class="edit-btn" onclick="cancel()">Cancel</button>
                <button class="edit-btn" onclick="editPara()">Save</button>
            </div>
        </div>
    `;

   paragraphContainer.innerHTML=inputTag;
    console.log(paragraphdata.innerText)
}

const cancel = ()=>{
    let text_area = document.getElementById('text-ara')
    paragraphContainer.removeChild(text_area)
    paragraphContainer.appendChild(paragraphdata)
}

// function editPara(){

// }