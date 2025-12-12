export const previewImageInput = document.querySelector('#previewImageInput')
export const displaySingleImge = document.querySelector('#displaySingleImge')
export const displayMultipleImge = document.querySelector('#displayMultipleImge')
export const previewImagesInput = document.querySelector('#previewImagesInput')
export const Form = document.querySelector('#SubmitForm') || document.querySelector('#updateForm')
export const submitFormBtn = document.querySelector('#submitFormBtn')
export const datatable = document.querySelector('#tabulator')
import Fetch from "./Fetch.js"

const notyf = new Notyf({
    duration: 2500,
    position: { x: 'right', y: 'bottom' },
    types: [
        { type: 'warning', background: 'orange', duration: 2000 },
        { type: 'info', background: 'lightblue', duration: 2000 }
    ]
}) // Set Notifications For Server Response

export function getDragAfterElement(container, y) {
    const draggableElements = [
        ...container.querySelectorAll(".field-group:not([style*='display: none'])")
    ]

    return draggableElements.reduce(
        (closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        },
        { offset: Number.NEGATIVE_INFINITY }
    ).element;
}

export function rearrangeFieldGroup(groups) {
    return groups.forEach((group, index) => {
        const counter = index + 1; // new order starts at 1
        group.setAttribute("data-counter", counter)
        group.querySelectorAll("[name]").forEach((input) => {
            input.name = input.name.replace(/\[\d+\]/, `[${counter}]`)
        })
    })
}

export const displayPreviewImage = async (e) => {
    const file = e.target.files[0]
    const reader = new FileReader()
    reader.onload = () => displaySingleImge.src = reader.result;
    reader.readAsDataURL(file)
}

// Function that display preview multiple images
export const displayPreviewImages = (e) => {
    const alert = document.querySelector('#imagesAlert')
    const files = e.target.files;
    const filesArray = Array.from(files)

    if (previewImg) previewImg.style.display = 'none';
    if (Formbtn.id === 'submitForm') previewMultipleImage.innerHTML = '';

    if (filesArray.length > 4) alert.style.display = 'block'
    else alert.style.display = 'none'

    filesArray.forEach(file => {
        const reader = new FileReader()
        const div = document.createElement('div')
        const ImgTag = document.createElement('img')
        const iTag = document.createElement('i')

        div.className = 'position-relative imgbox';
        iTag.className = 'bi bi-x-lg position-absolute z-2 top-50 start-50 translate-middle cross';

        div.appendChild(ImgTag)
        div.appendChild(iTag)

        reader.onload = () => {
            ImgTag.src = reader.result;
            iTag.dataset.image = file.name;
            ImgTag.classList.add('images')
        }
        reader.readAsDataURL(file)
        previewMultipleImage.appendChild(div)
    })
}

export const Notify = (data) => {
    if (!data.success) notyf.error(data.message)
    else notyf.success(data.message)
    // if (data.warning) notyf.open({ type: 'warning', message: data.warning })
    // if (data.info) notyf.open({ type: 'info', message: data.info })
    // if (data.error) notyf.error(data.error)
    // if (data.errors) data.errors.forEach(error => notyf.error(error))
    return;
}

export const openDangerModal = (api) => { // Handle Open Delete Modal
    modalconfirmdeleteBtn.onclick = () => handleDeleteRequest(api)
}

export const updatetableDataStatus = async (status, api) => {
    try {
        const res = await Fetch.patch(api, { status }, { 'Content-Type': 'application/json' })
        Notify(res)
    } catch (error) {
        console.error(error)
    }
}

const handleDeleteRequest = async (api) => {
    const res = await Fetch.delete(api)
    Notify(res)
    if (res.success) setTimeout(() => window.location.reload(), 1000)
}

export const setupSelect2 = async (selector, url, placeholder) => {

    $(selector).select2({
        placeholder,
        minimumResultsForSearch: 20,
        ajax: {
            url,
            dataType: 'json',
            delay: 250,
            cache: true,
            data: params => ({ search: params.term }),
            processResults: data => ({
                results: data.map(item => ({
                    id: item.value,
                    text: item.label
                }))
            })
        },
    })

    // ✅ When dropdown opens, trigger empty search so options appear immediately
    $(selector).on('select2:open', () => {
        $('.select2-search__field').val('').trigger('input')
    })
}