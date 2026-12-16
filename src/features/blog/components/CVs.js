import { useCallback, useEffect, useState } from "react";
import CV from "./CV";
import api from "../../../shared/utils/api";
import { CV_CONFIG } from "../../../shared/utils/constants";
import EditCVPopup from "./EditCVPopup";
import fallbackCVs from "../utils/fallbackCVs";

function CVs({ currentUser, openModal }) {
  const [cvs, setCvs] = useState([]);
  const [isFallbackData, setIsFallbackData] = useState(false);
  const [cvToEdit, setCVToEdit] = useState(null);
  const [isEditCVPopupOpen, setIsEditCVPopupOpen] = useState(false);
  const [isSendingReq, setIsSendingReq] = useState(false);

  useEffect(() => {
    let isMounted = true;

    api
      .getCVs()
      .then((data) => {
        if (!isMounted) return;
        const hasServerCVs = Array.isArray(data) && data.length > 0;
        setCvs(hasServerCVs ? data : fallbackCVs);
        setIsFallbackData(!hasServerCVs);
      })
      .catch((err) => {
        console.error("Error loading CVs:", err);
        if (isMounted) {
          setCvs(fallbackCVs);
          setIsFallbackData(true);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleEditCVPopupOpen = useCallback((cv) => {
    setCVToEdit(cv);
    setIsEditCVPopupOpen(true);
  }, []);

  const handleCloseEditCVPopup = useCallback(() => {
    setIsEditCVPopupOpen(false);
    setCVToEdit(null);
  }, []);

  function handleEditCV(cvId, data) {
    setIsSendingReq(true);
    api
      .editCV(cvId, data)
      .then((updatedCV) => {
        setCvs((currentCVs) =>
          currentCVs.map((cv) => (cv._id === updatedCV._id ? updatedCV : cv)),
        );
        handleCloseEditCVPopup();
      })
      .catch((err) => {
        openModal?.({
          status: "error",
          message: err.message || "Unable to update CV",
        });
      })
      .finally(() => setIsSendingReq(false));
  }

  return (
    <div className="background_color_blue">
      <section className="cv">
        <h2 className="section-title cv__title">CV</h2>
        <ul className="cv__container">
          {cvs.map((cv) => (
            <CV
              key={cv._id}
              cv={cv}
              version={CV_CONFIG[cv.language]}
              canEdit={currentUser?.role === "admin" && !isFallbackData}
              onEdit={handleEditCVPopupOpen}
            />
          ))}
        </ul>
      </section>
      <EditCVPopup
        isOpen={isEditCVPopupOpen}
        onClose={handleCloseEditCVPopup}
        cv={cvToEdit}
        onEditCV={handleEditCV}
        isSendingReq={isSendingReq}
      />
    </div>
  );
}

export default CVs;
