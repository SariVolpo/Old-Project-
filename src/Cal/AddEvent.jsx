import { useRef, useState } from "react"
import "./Calendar.css"
import swal from 'sweetalert'

export const AddEvent = ({ basicCalender, setBasicCalender, setForm }) => {
    const [thisM, setThisM] = useState(0)
    const [thisD, setThisD] = useState()
    const newEventTypeRef = useRef()
    const newEventTextRef = useRef()

    const addEvent = () => {
        const month = [...basicCalender.Month]
        const days = [...month[thisM].Days]
        const event = [...days[thisD].events]
        if (newEventTypeRef.current.value == 'עבר') {
            days[thisD].background = 'gray'
            {console.log(days[thisD])}
            setBasicCalender({ ...basicCalender, Month: month })
            localStorage.setItem(basicCalender.Style.name, JSON.stringify(basicCalender))
            swal('מצוין!', `עודכן`, 'success')
        }
        else
            if (event.length == 3)
                swal('אופס!', 'אין מקום בתאריך זה לארוע נוסף', 'error')
            else {
                event.push({ type: newEventTypeRef.current.value, text: newEventTextRef.current.value })
                days[thisD].events = event
                month[thisM].Days = days
                setBasicCalender({ ...basicCalender, Month: month })
                localStorage.setItem(basicCalender.Style.name, JSON.stringify(basicCalender))
                swal('מצוין!', `${newEventTextRef.current.value} נוסף בהצלחה!`, 'success')
            }
    }

    return <>
        <div className="form">
            <select onChange={event => setThisM(event.target.value)}>
                {basicCalender.Month.map((mon, i) => <option value={i}>{mon.name}</option>)}
            </select>
            <select onChange={event => setThisD(event.target.value)}>
                {basicCalender.Month[thisM].Days.map((day, i) => <option value={i}>{day.date}</option>)}
            </select>
            <input type="text" placeholder="שם הארוע" ref={newEventTextRef} />
            <input type="text" placeholder="סמל הארוע" ref={newEventTypeRef} />
            <button onClick={addEvent}>הוספה</button>
            <button onClick={() => setForm('false')}>הסתר טופס</button>
        </div>
    </>



}
