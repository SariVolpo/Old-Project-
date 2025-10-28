import "./Calendar.css"
export const Form = ({ setName, setColor, setLcolor, setFlag, calendar, setBasicCalender }) => {


    const create = () => {
        setFlag(true)
        localStorage.setItem(calendar.Style.name, JSON.stringify(calendar))
    }
    const old = (n) => {
        setName(n)
        setFlag(true)
        setBasicCalender(JSON.parse(localStorage.getItem(n)))
    }

    return <>
        <article>
            <div className="form create">
                <h3>יצירת לוח שנה חדש</h3>
                <label htmlFor="">שם</label><br />
                <input type="text" onBlur={(e) => {
                    setName(e.target.value)
                    calendar.Style.name = e.target.value
                }}></input>
                <label htmlFor="">צבע רקע</label><br />
                <input type="color" onBlur={(e) => {
                    setColor(e.target.value)
                    calendar.Style.color = e.target.value
                }} />
                <label htmlFor="">צבע אותיות</label><br />
                <input type="color" onBlur={(e) => {
                    setLcolor(e.target.value)
                    calendar.Style.lcolor = e.target.value
                }} />
                <button onClick={() => { create() }}>צור</button>
            </div>

            <div className="form select">
                <h3>בחירת לוח שנה קיים</h3>
                <select onChange={(e) => { old(e.target.value) }}>
                    <option >בחר לוח שנה</option>
                    {Object.keys(localStorage).map(k => {
                        return <option value={k}>{k}</option>
                    })}
                </select>
            </div>
        </article>
    </>
}
