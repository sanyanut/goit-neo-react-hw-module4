import ImageCard from "../ImageCard/ImageCard.jsx";
import css from './ImageGallery.module.css'
import {useEffect, useRef} from "react";
import PropTypes from 'prop-types';

const ImageGallery = ({photos, handleModal}) => {
  const bottomAnchorRef = useRef(null);
  const isFirstRender = useRef(true);

  const scrollToBottom = () => {
    bottomAnchorRef.current?.scrollIntoView({behavior: "smooth"});
  }

  useEffect(() => {
    if (!photos.length) {
      return;
    }

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    scrollToBottom();
  }, [photos])

  return (
    <div className={css.gallery}>
      <ul className={css.gallery_wrapper}>
        {photos.map((photo) => (
          <li className={css.gallery_card} key={photo.id}>
            <ImageCard photo={photo} handleModal={handleModal}/>
          </li>
        ))}
      </ul>
      {photos.length > 0 && <div ref={bottomAnchorRef}></div>}
    </div>
  )
}

ImageGallery.propTypes = {
  photos: PropTypes.arrayOf(PropTypes.object).isRequired,
  handleModal: PropTypes.func.isRequired
}

export default ImageGallery;