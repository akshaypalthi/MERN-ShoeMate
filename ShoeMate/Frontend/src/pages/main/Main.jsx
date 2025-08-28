import Newcollections from "../../components/NewCollections/Newcollections"
import PopularW from "../../components/Popular/PopularW"
import PopularM from "../../components/Popular/PopularM"
export default function Main(){
    return (
        <>
        <Newcollections type={'Women'}/>
        <PopularW />
        `<Newcollections type={'Men'}/>`
        <PopularM />
        </>
    )
}