import { GetUser, DeletUser, Postuser, EditUser } from "./main.js";

let box = document.querySelector(".box")
let add = document.querySelector(".add")
let dialog = document.querySelector(".dialog")
let addForm = document.querySelector(".addForm")
let close = document.querySelector(".close")
let rew = document.querySelector(".rew")
let api = "https://6993274e8f29113acd4028d6.mockapi.io/api/add"
let idx = null
let srch = document.querySelector(".srch")
let dialog1 = document.querySelector(".dialog1")



srch.oninput = () => {
    let value = srch.value.toLowerCase()


    let arr = document.querySelectorAll(".box tr")
    arr.forEach(el => {
        let text = el.innerText.toLowerCase()
        if (text.includes(value)) {
            el.style.display = ""
        }
        else {
            el.style.display = "none"
        }
    })
}






add.onclick = () => {
    dialog.show()
}
close.onclick = () => {
    dialog.close()
}

addForm.onsubmit = (event) => {
    event.preventDefault()
    let obj = {
        name: addForm["name"].value,
        avatar: addForm["avatar"].value,
        DataCreated: addForm["data"].value,
        role: addForm["Role"].value
    }
    if (rew.innerHTML == "Edit") {
        EditUser(idx, obj)
        dialog.close()


        rew.innerHTML = "Add"
        idx = null

    } else {
        Postuser(obj)

    }
    addForm.reset()

}




function filt(el) {
    idx = el.id
    rew.innerHTML = "Edit"
    addForm["avatar"].value = el.avatar
    addForm["name"].value = el.name
    addForm["data"].value = el.DataCreated
    addForm["Role"].value = el.role
}




function Showuser(data) {
    box.innerHTML = ""
    data.forEach(el => {




        let tr = document.createElement("tr")
        let tdId = document.createElement("td")
        let tdName = document.createElement("td")
        let tdAvatar = document.createElement("td")
        let img = document.createElement("img")

        let tdData = document.createElement("td")
        let tdrole = document.createElement("td")
        let tdActions = document.createElement("td")
        let btnDelet = document.createElement("button")
        let btnEdit = document.createElement("button")
        let btnInfo = document.createElement("button")

        tdId.innerHTML = el.id
        tdName.innerHTML = el.name
        img.src = el.avatar
        tdData.innerHTML = el.DataCreated
        tdrole.innerHTML = el.role
        btnDelet.innerHTML = "Delet"
        btnEdit.innerHTML = "Edit"
        btnInfo.innerHTML = "Info"


        btnDelet.onclick = () => {
            DeletUser(el.id)
        }

        btnEdit.onclick = () => {
            filt(el)
            dialog.show()
        }

        btnInfo.onclick = () => {

            dialog1.innerHTML = `
            <h2>Information</h2>
            <p><b>Name</b> ${el.name}</p> 
            <p><b>Data Created</b> ${el.DataCreated}</p> 
            <p><b>Role</b> ${el.role}</p> 
            <button class="gred">Closed</button>
`

            dialog1.show()

            let gred = dialog1.querySelector(".gred")
            gred.onclick = () => {
                dialog1.close()
            }
        }




        img.classList = "img"

        tdAvatar.append(img)
        tdActions.append(btnDelet, btnEdit, btnInfo)
        tr.append(tdId, tdAvatar, tdName, tdData, tdrole, tdActions)
        box.append(tr)



    });


}



export { api, Showuser }