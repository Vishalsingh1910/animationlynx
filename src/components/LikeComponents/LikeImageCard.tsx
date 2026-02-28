import "../../components/ImageCardComponents/index.css";
import type { Picture } from "../../Pictures/furnitures/furnituresPictures.tsx";
import LikeIcon from "./LikeIcon.tsx";

export default function LikeImageCard(props: { picture: Picture }) {
  const { picture } = props;

  return (
    <view className="picture-wrapper">
      <image
        style={{ width: "100%", aspectRatio: picture.width / picture.height }}
        src={picture.src}
      />
      <LikeIcon />
    </view>
  );
}