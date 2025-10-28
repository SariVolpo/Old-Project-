export const Select = ({list,label}) => {
    return <>
        <label>{label}</label><br />
        <select>
            <option selected disabled>{label}</option>
            {list.map((x)=> <option>{x}</option>)}
        </select><br /><br />
    </>
}
