import { baseUrl } from "@/constants/baseUrl";
import AddToCart from "@/components/AddToCart";
import Image from "next/image";
import AdminBtns from "@/components/AdminBtns";
import styles from "./styles.module.css";

const getFurnitureItem = async (id) => {
  const res = await fetch(
    `${baseUrl}/furniture/getItem/${id}`,
    { cache: 'no-store' }
  );

  return await res.json();
}

export default async function FurnitureItem({ params }) {
  const { id } = await params;

  const item = await getFurnitureItem(id);

  const {
    title,
    price,
    description,
    photoUrls,
  } = item;

  const [bigPhotoUrl, ...smallPhotoUrls] = photoUrls;

  return (
    <main className={styles.main}>
      <div className={styles.photos}>
        <div className={styles.smallPhotos}>
          {smallPhotoUrls.map((url, i) => (
            <Image
              key={url}
              src={url}
              alt={`small photo of ${title} #${i + 1}`}
              width={127}
              height={138}
            />
          ))}
        </div>
        <Image
          src={bigPhotoUrl}
          alt={`big photo of ${title}`}
          width={570}
          height={620}
        />
      </div>
      <div className={styles.info}>
        <h2>{title}</h2>
        <p>{price} р.</p>
        <p>{description}</p>
        <AddToCart
          id={id}
          title={title}
          price={price}
          photo={bigPhotoUrl}
        />
        <AdminBtns item={{id, ...item}} />
      </div>
    </main>
  );
}
