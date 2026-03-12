import type { FC } from "react";
import { BookHeading } from "./BookHeading";
import styles from "./Book.module.css"

interface Props {
  title: string;
  author: string;
  year: number;
  avatar: string;
}

export const Book: FC<Props> = ({ title, author, year, avatar}) => {
  return (
    <div className={styles.card}>
      <BookHeading title = {title}/>
      <p>Название: {title}</p>
      <p>Автор: {author}</p>
      <p>Год: {year}</p>
      <img src={avatar} alt={title} />
    </div>
  );
};

