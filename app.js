const container =
  document.getElementById("studentsContainer");

const searchInput =
  document.getElementById("searchInput");

let students = [];


async function getStudents(){


  container.innerHTML = `

    <div class="col-span-full flex justify-center py-20">

      <div class="w-14 h-14 border-4 border-blue-500 border-t-transparent rounded-full animate-spin">
      </div>

    </div>

  `;

  try{

    const response = await fetch(
      "https://randomuser.me/api/?results=20"
    );

    const data = await response.json();

    students = data.results;

    renderStudents(students);

  }catch(error){

    console.error(error);

    container.innerHTML = `

      <p class="text-red-500 text-center text-xl">

        Error al cargar alumnos

      </p>

    `;
  }

}


function renderStudents(data){

  container.innerHTML = "";

  data.forEach(student => {

    container.innerHTML += `

      <div class="fade-in card-hover bg-white rounded-2xl shadow-lg overflow-hidden">

        <!-- IMAGEN -->

        <img
          src="${student.picture.large}"
          class="w-full h-60 object-cover hover:scale-110 transition duration-500"
        >

        <!-- CONTENIDO -->

        <div class="p-5">

          <h2 class="text-2xl font-bold text-slate-800">

            ${student.name.first}
            ${student.name.last}

          </h2>

          <p class="text-slate-500 mt-2">

            ${student.location.country}

          </p>

          <p class="text-slate-400 text-sm mt-2 break-all">

            ${student.email}

          </p>

          <!-- BOTÓN -->

          <button
            onclick="showDetails('${student.login.uuid}')"
            class="mt-5 w-full bg-slate-900 text-white py-3 rounded-xl hover:bg-slate-700 hover:scale-105 transition duration-300"
          >
            Ver detalle
          </button>

        </div>

      </div>

    `;
  });

}

searchInput.addEventListener("input", () => {

  const value = searchInput.value.toLowerCase();

  const filtered = students.filter(student => {

    const fullName = `
      ${student.name.first}
      ${student.name.last}
    `.toLowerCase();

    return fullName.includes(value);

  });

  renderStudents(filtered);

});


function showDetails(id){

  const student = students.find(
    student => student.login.uuid === id
  );

  const modal =
    document.getElementById("modal");

  const modalContent =
    document.getElementById("modalContent");

  modalContent.innerHTML = `

    <div class="text-center">

      <!-- FOTO -->

      <img
        src="${student.picture.large}"
        class="w-36 h-36 rounded-full mx-auto shadow-lg"
      >

      <!-- NOMBRE -->

      <h2 class="text-3xl font-bold mt-5 text-slate-800">

        ${student.name.first}
        ${student.name.last}

      </h2>

      <!-- EMAIL -->

      <p class="text-slate-500 mt-2 break-all">

        ${student.email}

      </p>

      <!-- INFORMACIÓN -->

      <div class="mt-6 space-y-3 text-left">

        <p>

          <span class="font-bold">
            Teléfono:
          </span>

          ${student.phone}

        </p>

        <p>

          <span class="font-bold">
            País:
          </span>

          ${student.location.country}

        </p>

        <p>

          <span class="font-bold">
            Ciudad:
          </span>

          ${student.location.city}

        </p>

        <p>

          <span class="font-bold">
            Edad:
          </span>

          ${student.dob.age}

        </p>

        <p>

          <span class="font-bold">
            Dirección:
          </span>

          ${student.location.street.name}
          ${student.location.street.number}

        </p>

      </div>

    </div>

  `;

  modal.classList.remove("hidden");

  modal.classList.add("flex");

}


const closeModal =
  document.getElementById("closeModal");

closeModal.addEventListener("click", () => {

  const modal =
    document.getElementById("modal");

  modal.classList.remove("flex");

  modal.classList.add("hidden");

});


getStudents();