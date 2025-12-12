import Fetch from "./Fetch.js";
import {
  datatable, displayPreviewImage, updatetableDataStatus,
  Form, Notify, previewImageInput, openDangerModal,
} from "./variable.js";

// Initialize plugins if elements exist
datatable && initializeTabulator();

if ($('.iconpicker').length) {
  $('.iconpicker').iconpicker({
    fullClassFormatter: function (val) {
      return 'fa ' + val;
    }
  });
}

if ($('.summernote').length) {
  $('.summernote').summernote({
    placeholder: 'Start typing...',
    height: 300
  });
}

if ($('.select2').length) {
  $('.select2').select2();
}

// Handle image preview
if (previewImageInput) {
  previewImageInput.onchange = (e) => displayPreviewImage(e);
}

// Handle form submission
if (Form) {
  Form.onsubmit = async (e) => {
    try {
      e.preventDefault();
      let res;
      submitFormBtn.disabled = true;
      submitFormBtn.innerHTML = 'Submitting...';

      const formdata = new FormData(e.target);
      document.querySelector('.summernote') && formdata.delete('files');

      if (Form.id === 'SubmitForm') res = await Fetch.post(apiInput.value.trim(), formdata);
      else res = await Fetch.put(`${apiInput.value.trim()}/${e.target.dataset?.id}`, formdata);
      // for (let [key, value] of formdata.entries()) {
      //   console.log(key, value);
      // }

      Notify(res);
      if (res.success && res.redirect) {
        setTimeout(() => {
          window.location.href = res.redirect;
        }, res.delay || 800);
      }
    } catch (error) {
      console.error(error);
    } finally {
      submitFormBtn.disabled = false;
      submitFormBtn.innerHTML = 'Submit';
    }
  };
}

// Handle datatable actions
if (datatable) {
  datatable.onclick = (e) => {
    const endApi = `${apiInput.value.trim()}/${e.target.dataset.id}`;

    if (e.target.closest('.danger-modal')) openDangerModal(endApi);
    if (e.target.closest('.status')) updatetableDataStatus(e.target.checked, endApi);
    if (e.target.closest('.edit')) getTableRowData(endApi);
  };
}