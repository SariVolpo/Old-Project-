export const Input=({placeholder,label,type})=>{

    let count=0

    return<>
    <label>{label}</label><br />
    <input type={type} placeholder={placeholder} /><br /><br />
    </>
}