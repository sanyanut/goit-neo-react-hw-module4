import css from './ImageCard.module.css'
import PropTypes from 'prop-types';

const ImageCard = ({photo, handleModal}) => (
  <div className={css.gallery_card__inner}>
    <img className={css.gallery_card__image}
         src={photo.urls?.small}
         alt={photo?.alt_description}
         onClick={() => handleModal(photo)}/>
  </div>
)

ImageCard.propTypes = {
  photo: PropTypes.object.isRequired,
  handleModal: PropTypes.func.isRequired
}

export default ImageCard