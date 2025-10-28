import { Input } from "./Input"
import { Form } from "./Form"
import { MultiForm } from "./MultiForm"
import { Select } from "./Select"
import './Style.css'

export const Main = () => {

    let bank=['יהב','מזרחי טפחות','פאגי','פועלים','מרכנתיל']

    return <>
        <MultiForm>
            <Form title={'פרטים אישיים'}>
                {/* ת.ז, שם פרטי, שם משפחה, תאריך לידה, כתובת, טלפון, אימייל */}
                <Input type={'text'} placeholder={'תעודת זהות'} label={'תעודת זהות'}></Input>
                <Input type={'text'} placeholder={'שם פרטי'} label={'שם פרטי'}></Input>
                <Input type={'text'} placeholder={'שם משפחה'} label={'שם משפחה'}></Input>
                <Input type={'date'} placeholder={'תאריך לידה'} label={'תאריך לידה'}></Input>
                <Input type={'text'} placeholder={'כתובת'} label={'כתובת'}></Input>
                <Input type={'text'} placeholder={'טלפון'} label={'טלפון'}></Input>
                <Input type={'email'} placeholder={'אימייל'} label={'אימייל'}></Input>
            </Form>
            <Form title={'פרטי משפחה'}>
                {/* שמות ההורים, כמות הילדים, כמות אחים מעל גיל 19 */}
                <Input type={'text'} placeholder={'שם האב'} label={'שם האב'}></Input>
                <Input type={'text'} placeholder={'שם האם'} label={'שם האם'}></Input>
                <Input type={'number'} placeholder={'כמות הילדים'} label={'כמות הילדים'}></Input>
                <Input type={'number'} placeholder={'כמות הילדים מעל גיל 19'} label={'כמות הילדים מעל גיל 19'}></Input>
            </Form>
            <Form title={'פרטי לימודים'}>
                {/* מגמה, שכר לימוד שנתי, שנות לימוד */}
                <Input type={'text'} placeholder={'מגמה'} label={'מגמה'}></Input>
                <Input type={'number'} placeholder={'שכר לימוד שנתי'} label={'שכר לימוד שנתי'}></Input>
                <Input type={'number'} placeholder={'שנות לימוד'} label={'שנות לימוד'}></Input>
            </Form>
            <Form title={'פרטי חשבון בנק'}>
                {/* בעל החשבון, מספר + שם בנק (בחירה מרשימה), מספר סניף, מספר חשבון */}
                <Input type={'text'} placeholder={'שם בעל החשבון'} label={'שם בעל החשבון'}></Input>
                <Select label={'בנק'} list={bank}></Select>
                <Input type={'text'} placeholder={'מספר סניף'} label={'מספר סניף'}></Input>
                <Input type={'text'} placeholder={'מספר חשבון'} label={'מספר חשבון'}></Input>
                </Form>
        </MultiForm>
    </>
}