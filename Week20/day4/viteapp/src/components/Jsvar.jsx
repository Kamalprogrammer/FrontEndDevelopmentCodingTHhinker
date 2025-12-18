import styles from"./Jsvar.module.css"
export default function Jsvar(){
    const image = "https://i.imgflip.com/4/1c1uej.jpg";
    const altString = "This is not funny"
    

    return(
        <>
        <img className={styles.App} src={image} alt={altString} />
        <img className={styles.sec} src={image} alt={altString} />
   </>
    )
}