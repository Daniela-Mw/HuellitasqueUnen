import { useState } from "react"
import api from "../../services/api"
import { Form, Button, Container, Image } from "react-bootstrap"
import { useNavigate } from "react-router-dom"


function EditProfile(){


const navigate = useNavigate()
const user = JSON.parse(localStorage.getItem("user"))


const [password,setPassword]=useState("")
const [image,setImage]=useState(null)


const handleImage = (e)=>{
setImage(e.target.files[0])
}


const handleSubmit = async(e)=>{
e.preventDefault()


let avatar = user.avatar


if(image){
const imageName = image.name
avatar = "/uploads/" + imageName
}


const updatedUser = {
...user,
password: password || user.password,
avatar
}


await api.put("/users/"+user.id, updatedUser)


localStorage.setItem("user", JSON.stringify(updatedUser))


// redirección por rol
if(updatedUser.rol === "ADMIN"){
navigate("/admin")
}else{
navigate("/dashboard")
}


}


return(


<Container className="mt-5">


<h2>Editar perfil</h2>


<div className="text-center mb-3">
<Image src={user.avatar} roundedCircle width="100" height="100"/>
</div>


<Form onSubmit={handleSubmit}>


<Form.Group>
<Form.Label>Email</Form.Label>
<Form.Control value={user.email} disabled />
</Form.Group>


<Form.Group className="mt-3">
<Form.Label>Nueva contraseña</Form.Label>
<Form.Control
type="password"
onChange={(e)=>setPassword(e.target.value)}
/>
</Form.Group>


<Form.Group className="mt-3">
<Form.Label>Nueva imagen</Form.Label>
<Form.Control
type="file"
onChange={handleImage}
/>
</Form.Group>


<Button className="mt-4" type="submit">
Guardar cambios
</Button>


</Form>


</Container>


)


}


export default EditProfile
