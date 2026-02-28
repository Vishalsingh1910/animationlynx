import { furnituresPictures } from "../../Pictures/furnitures/furnituresPictures.tsx";
import ImageCard from "./ImageCard.tsx";
import "../../components/ImageCardComponents/index.css";
import LikeImageCard from "../LikeComponents/LikeImageCard.tsx";

export default function FirstImageCard() {
  const MyFirstPicture = furnituresPictures[0];
  return (
    <view className="gallery-wrapper single-card">
      <LikeImageCard picture={MyFirstPicture} />
    </view>
  );
}
