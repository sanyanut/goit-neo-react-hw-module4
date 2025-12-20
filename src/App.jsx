import React, {useEffect, useState} from "react";
import Modal from 'react-modal';
import toast, {Toaster} from 'react-hot-toast'
import {fetchPhotosByQuery} from "./api/photos.js";
import SearchBar from "./components/SearchBar/SearchBar.jsx";
import LoadMoreBtn from "./components/LoadMoreBtn/LoadMoreBtn.jsx";
import ImageGallery from "./components/ImageGallery/ImageGallery.jsx";
import Loader from "./components/Loader/Loader.jsx";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage.jsx";
import ImageModal from "./components/ImageModal/ImageModal.jsx";


Modal.setAppElement('#root');

function App() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalData, setModalData] = useState("");


  useEffect(() => {
    if (!searchQuery) return;
    const handleFetch = async () => {
      try {
        setError(false);
        setLoading(true)
        const data = await fetchPhotosByQuery(searchQuery, page)
        if (!data.total_pages) {
          setLoading(false);
          toast.error("We didn't find any photos");
        }
        setTotalPages(data.total_pages)
        setPhotos((prevState) => [...prevState, ...data.results]);
      } catch (e) {
        setError(true);
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    handleFetch();
  }, [page, searchQuery])

  const handleSearch = (query) => {
    if (searchQuery === query) return

    setSearchQuery(query);
    setPhotos([])
    setPage(1)
  }

  const handleLoadMore = async () => {
    setPage(page + 1);
  }

  const handleModal = (photo) => {
    setIsModalOpen(true)
    setModalData(photo);
  }

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalData("");
  }

  return (
    <>
      <Toaster
        position="top-right"
      />
      <SearchBar
        onSubmit={handleSearch}
      />
      <ImageGallery
        photos={photos}
        handleModal={handleModal}
      />
      <Loader
        loading={loading}
      />
      {photos.length > 0 &&
        page < totalPages &&
        !loading &&
        <LoadMoreBtn onLoadMore={handleLoadMore}/>
      }
      {error && <ErrorMessage/>}
      <ImageModal
        photo={modalData}
        isOpen={isModalOpen}
        onRequestClose={handleCloseModal}
      />
    </>
  )
}

export default App
