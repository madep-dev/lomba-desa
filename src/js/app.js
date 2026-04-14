$(document).on("submit", ".form-penilaian", function (e) {
    e.preventDefault();

    const form = $(this);

    const data = {
        desa: $("#desa").val(),
        kecamatan: $("#kecamatan").val(),
        petugas: $("#petugas").val(),
        instansi: $("#instansi").val(),
        indikator: form.find("[name='indikator']").val(),

        subindikator: form
            .find("[name='subindikator[]']")
            .map(function () {
                return $(this).val();
            })
            .get(),
        nilai2023: form
            .find("[name='nilai2023[]']")
            .map(function () {
                return $(this).val();
            })
            .get(),
        nilai2024: form
            .find("[name='nilai2024[]']")
            .map(function () {
                return $(this).val();
            })
            .get(),
        nilaiUmum: form
            .find("[name='nilaiUmum[]']")
            .map(function () {
                return $(this).val();
            })
            .get(),
    };

    Swal.fire({
        title: "Menyimpan...",
        text: "Mohon tunggu sebentar",
        width: "28em",
        padding: "1em 0 1em 0",
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        },
    });

    $.ajax({
        url: "https://script.google.com/macros/s/AKfycbxYPIUgSjECYeS3HYnTHOuJ-6jVMERuNAr4Hy-jCzqRlUqG4GRkMOK_hvJbu__7vMME/exec",
        method: "POST",
        data: data,
        traditional: true,

        success: function (res) {
            console.log(data);
            Swal.fire({
                icon: "success",
                title: "Berhasil",
                text: "Data berhasil disimpan",
                width: "28em",
                padding: "1em 0 1em 0",
                confirmButtonText: "Oke",
                confirmButtonColor: "#1d4ed8",
            });
        },

        error: function (err) {
            Swal.fire({
                icon: "error",
                title: "Gagal",
                text: "Terjadi kesalahan saat menyimpan",
                width: "28em",
                padding: "1em 0 1em 0",
                confirmButtonText: "Oke",
                confirmButtonColor: "#1d4ed8",
            });
            console.error(err);
        },
    });
});
