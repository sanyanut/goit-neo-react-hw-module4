import css from './ImageModal.module.css'
import Modal from 'react-modal';
import PropTypes from 'prop-types';

const customStyles = {
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  content: {
    overflow: 'hidden',
    padding: 0,
    border: 'none',
    backgroundColor: 'transparent',
    width: 'fit-content',
    height: 'fit-content',
    left: '50%',
    top: '50%',
    transform: 'translate(-50%, -50%)',
  }
}

const ImageModal = ({photo, isOpen, onRequestClose}) => {
  const image = photo.urls?.regular;
  const alt = photo?.alt_description;

  return (
    <Modal isOpen={isOpen} onRequestClose={onRequestClose} style={customStyles}>
      <div className={css.modal_wrapper}>
        <div className={css.modal_image__wrapper}>
          <img className={css.modal_image} src={image} alt={alt}/>
        </div>
        <div className={css.modal_description}>
          {photo.description && <p>Description: {photo?.description}</p>}
          {photo.user?.name && <p>Author: {photo.user.name}</p>}
          {photo.user?.total_likes > 0 && <p>Total Likes: {photo.user?.total_likes}</p>}
        </div>
      </div>

    </Modal>
  )
}

ImageModal.propTypes = {
  photo: PropTypes.object.isRequired,
  isOpen: PropTypes.bool.isRequired,
  onRequestClose: PropTypes.func.isRequired,
}

export default ImageModal;