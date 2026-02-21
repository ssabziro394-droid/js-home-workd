import { api, Showuser } from "./api.js"

async function GetUser() {
    try {
        const { data } = await axios.get(api)
        Showuser(data)
    } catch (error) {
        console.error(error);

    }
}


async function Postuser(obj) {
    try {
        await axios.post(api, obj)
        GetUser()
    } catch (error) {
    console.error(error);
    
    }
}
async function EditUser(id,obj) {
     try {
        await axios.put(`${api}/${id}`,obj)
        GetUser()
     } catch (error) {
        console.error(error);
        
     }
} 




async function DeletUser(id) {
    try {
        await axios.delete(`${api}/${id}`)
        GetUser()
    } catch (error) {
        console.error(error);

    }
}
GetUser()


export { GetUser, DeletUser,Postuser ,EditUser}