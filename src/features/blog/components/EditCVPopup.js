import { useEffect, useMemo, useRef, useState } from "react";
import BlogForm from "./BlogForm";
import BlogInput from "./BlogInput";
import BlogCloseButton from "./BlogCloseButton";
import isValidUrl from "../../../shared/utils/isValidUrl";
import useInitialFocus from "../../../shared/hooks/useInitialFocus";
import useFocusTrap from "../../../shared/hooks/useFocusTrap";
import useReturnFocus from "../../../shared/hooks/useReturnFocus";
import useCloseOnEsc from "../../../shared/hooks/useCloseOnEsc";
import useLockBodyScroll from "../../../shared/hooks/useLockBodyScroll";
import useOverlayClickClose from "../../../shared/hooks/useOverlayClickClose";

const CV_LANGUAGE_LABELS = {
  en: "English",
  de: "German",
  ru: "Russian",
};

function EditCVPopup({ isOpen, onClose, cv, onEditCV, isSendingReq }) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [titleError, setTitleError] = useState("");
  const [urlError, setUrlError] = useState("");

  useEffect(() => {
    if (!isOpen || !cv) return;
    setTitle(cv.title || "");
    setUrl(cv.url || "");
    setTitleError("");
    setUrlError("");
  }, [cv, isOpen]);

  const isEdited = Boolean(cv && (title.trim() !== cv.title || url.trim() !== cv.url));
  const isFormValid = useMemo(
    () =>
      Boolean(
        title.trim().length >= 2 &&
          title.trim().length <= 50 &&
          isValidUrl(url.trim()) &&
          !titleError &&
          !urlError &&
          isEdited,
      ),
    [title, url, titleError, urlError, isEdited],
  );

  function handleTitleChange(event) {
    const value = event.target.value;
    setTitle(value);
    setTitleError(
      !value.trim()
        ? "Title is required"
        : value.trim().length < 2 || value.trim().length > 50
          ? "Title must be between 2 and 50 characters"
          : "",
    );
  }

  function handleUrlChange(event) {
    const value = event.target.value.trim();
    setUrl(event.target.value);
    setUrlError(
      !value
        ? "URL is required"
        : !isValidUrl(value)
          ? "Please enter a valid URL"
          : "",
    );
  }

  function clearInputs() {
    setTitle("");
    setUrl("");
    setTitleError("");
    setUrlError("");
  }

  function handleClose() {
    clearInputs();
    onClose();
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!isFormValid || isSendingReq || !cv) return;
    onEditCV(cv._id, { title: title.trim(), url: url.trim() });
  }

  const popupRef = useRef(null);
  useReturnFocus(isOpen);
  useInitialFocus(isOpen, popupRef);
  useFocusTrap(isOpen, popupRef);
  useCloseOnEsc(isOpen, handleClose);
  useLockBodyScroll(isOpen);
  const handleOverlayClickClose = useOverlayClickClose(isOpen, handleClose);

  if (!isOpen || !cv) return null;

  return (
    <div
      className="popup popup_type_get-in-touch popup_is-opened"
      onMouseDown={handleOverlayClickClose}
    >
      <div
        ref={popupRef}
        className="new-project edit-cv"
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-cv-title"
        tabIndex={-1}
      >
        <BlogForm
          formName="edit-cv"
          formClassname="new-project__form"
          titleClassname="new-project__title"
          titleId="edit-cv-title"
          title={`Edit ${CV_LANGUAGE_LABELS[cv.language] || "CV"} CV`}
          buttonClassname="new-project__submit-btn"
          buttonText="Save"
          isFormValid={isFormValid}
          isSendingReq={isSendingReq}
          onSubmit={handleSubmit}
        >
          <BlogInput
            inputName="CV title"
            placeholder="Title"
            classname="blog-input__field blog-input__field_type_project-title"
            inputType="text"
            inputValue={title}
            onChange={handleTitleChange}
            isSendingReq={isSendingReq}
            error={titleError}
            maxLength={50}
          />
          <BlogInput
            inputName="CV URL"
            placeholder="URL"
            classname="blog-input__field blog-input___fieldtype_project-link"
            inputType="url"
            inputValue={url}
            onChange={handleUrlChange}
            isSendingReq={isSendingReq}
            error={urlError}
          />
        </BlogForm>
        <BlogCloseButton
          classname="blog-close-btn blog-close-btn_location_new-project-popup"
          onClick={handleClose}
          ariaLabel="Close dialog"
        />
      </div>
    </div>
  );
}

export default EditCVPopup;
