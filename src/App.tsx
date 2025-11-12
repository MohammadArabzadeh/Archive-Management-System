import React, { useState, useEffect } from "react";
import {
  FileText,
  Plus,
  Search,
  Trash2,
  Edit,
  X,
  Check,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

export default function ArchiveManager() {
  const [documents, setDocuments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [multiSearchTerm, setMultiSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showMultiAddModal, setShowMultiAddModal] =
    useState(false);
  const [showMultiSearchModal, setShowMultiSearchModal] =
    useState(false);
  const [showAllDocsModal, setShowAllDocsModal] =
    useState(false);
  const [showPasswordModal, setShowPasswordModal] =
    useState(false);
  const [passwordAction, setPasswordAction] = useState("");
  const [isLocked, setIsLocked] = useState(false);
  const [password, setPassword] = useState("");
  const [tempPassword, setTempPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [multiDocs, setMultiDocs] = useState([
    { number: "", status: "" },
  ]);
  const [formData, setFormData] = useState({
    number: "",
    status: "",
  });
  const [deleteNumber, setDeleteNumber] = useState("");

  useEffect(() => {
    const storedPassword = localStorage.getItem(
      "archivePassword",
    );
    const storedDocs = localStorage.getItem("archiveDocuments");

    if (storedPassword) {
      setIsLocked(true);
      setPassword(storedPassword);
    }

    if (storedDocs && !isLocked) {
      setDocuments(JSON.parse(storedDocs));
    }
  }, []);

  useEffect(() => {
    if (documents.length > 0 && !isLocked) {
      localStorage.setItem(
        "archiveDocuments",
        JSON.stringify(documents),
      );
    }
  }, [documents, isLocked]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (tempPassword === password) {
      setIsLocked(false);
      const storedDocs = localStorage.getItem(
        "archiveDocuments",
      );
      if (storedDocs) {
        setDocuments(JSON.parse(storedDocs));
      }
      setTempPassword("");
    } else {
      alert("رمز عبور اشتباه است");
    }
  };

  const handleSetPassword = (e) => {
    e.preventDefault();
    if (newPassword && newPassword === confirmPassword) {
      setPassword(newPassword);
      localStorage.setItem("archivePassword", newPassword);
      setIsLocked(true);
      setNewPassword("");
      setConfirmPassword("");
      alert("رمز عبور با موفقیت تنظیم شد");
    } else {
      alert("رمز عبور و تأیید آن یکسان نیست");
    }
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (
      tempPassword === password &&
      newPassword === confirmPassword
    ) {
      setPassword(newPassword);
      localStorage.setItem("archivePassword", newPassword);
      setShowPasswordModal(false);
      setTempPassword("");
      setNewPassword("");
      setConfirmPassword("");
      alert("رمز عبور با موفقیت تغییر کرد");
    } else {
      alert("اطلاعات وارد شده صحیح نیست");
    }
  };

  const handleDisablePassword = (e) => {
    e.preventDefault();
    if (tempPassword === password) {
      setPassword("");
      localStorage.removeItem("archivePassword");
      setIsLocked(false);
      setShowPasswordModal(false);
      setTempPassword("");
      alert("رمز عبور غیرفعال شد");
    } else {
      alert("رمز عبور اشتباه است");
    }
  };

  const handleAddDocument = (e) => {
    e.preventDefault();
    if (formData.number && formData.status) {
      const newDoc = {
        id: Date.now(),
        number: formData.number,
        status: formData.status,
        date: new Date().toLocaleString("fa-IR"),
      };
      setDocuments([...documents, newDoc]);
      setFormData({ number: "", status: "" });
      setShowAddModal(false);
      alert("پرونده با موفقیت افزوده شد");
    }
  };

  const handleAddMultipleDocuments = (e) => {
    e.preventDefault();
    const validDocs = multiDocs.filter(
      (doc) => doc.number && doc.status,
    );
    if (validDocs.length > 0) {
      const newDocs = validDocs.map((doc) => ({
        id: Date.now() + Math.random(),
        number: doc.number,
        status: doc.status,
        date: new Date().toLocaleString("fa-IR"),
      }));
      setDocuments([...documents, ...newDocs]);
      setMultiDocs([{ number: "", status: "" }]);
      setShowMultiAddModal(false);
      alert(`${validDocs.length} پرونده با موفقیت افزوده شد`);
    }
  };

  const handleUpdateStatus = (e) => {
    e.preventDefault();
    if (formData.number && formData.status) {
      const doc = documents.find(
        (d) => d.number === formData.number,
      );
      if (doc) {
        setDocuments(
          documents.map((d) =>
            d.number === formData.number
              ? {
                  ...d,
                  status: formData.status,
                  date: new Date().toLocaleString("fa-IR"),
                }
              : d,
          ),
        );
        setFormData({ number: "", status: "" });
        alert("وضعیت پرونده با موفقیت تغییر کرد");
      } else {
        alert("پرونده با این شماره یافت نشد");
      }
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm) {
      const doc = documents.find(
        (d) => d.number === searchTerm,
      );
      if (doc) {
        alert(
          `شماره پرونده: ${doc.number}\nوضعیت: ${doc.status}\nتاریخ: ${doc.date}`,
        );
      } else {
        alert("پرونده با این شماره یافت نشد");
      }
      setSearchTerm("");
    }
  };

  const handleMultiSearch = (e) => {
    e.preventDefault();
    const numbers = multiSearchTerm
      .split(" ")
      .filter((n) => n.trim());
    const found = documents.filter((d) =>
      numbers.includes(d.number),
    );

    if (found.length > 0) {
      const results = found
        .map(
          (d) =>
            `شماره: ${d.number} | وضعیت: ${d.status} | تاریخ: ${d.date}`,
        )
        .join("\n\n");
      alert(`نتایج جستجو:\n\n${results}`);
    } else {
      alert("هیچ پرونده‌ای با این شماره‌ها یافت نشد");
    }
    setMultiSearchTerm("");
    setShowMultiSearchModal(false);
  };

  const handleDeleteDocument = (id) => {
    if (window.confirm("آیا از حذف این پرونده مطمئن هستید؟")) {
      setDocuments(documents.filter((d) => d.id !== id));
      alert("پرونده با موفقیت حذف شد");
    }
  };

  const handleDeleteByNumber = (e) => {
    e.preventDefault();
    if (deleteNumber) {
      const doc = documents.find((d) => d.number === deleteNumber);
      if (doc) {
        if (
          window.confirm(
            `آیا از حذف پرونده شماره ${deleteNumber} مطمئن هستید؟`,
          )
        ) {
          setDocuments(documents.filter((d) => d.number !== deleteNumber));
          setDeleteNumber("");
          alert("پرونده با موفقیت حذف شد");
        }
      } else {
        alert("پرونده با این شماره یافت نشد");
      }
    }
  };

  const handleDeleteAll = (e) => {
    e.preventDefault();
    if (tempPassword === password) {
      setDocuments([]);
      localStorage.removeItem("archiveDocuments");
      setShowPasswordModal(false);
      setTempPassword("");
      alert("تمام پرونده‌ها حذف شدند");
    } else {
      alert("رمز عبور اشتباه است");
    }
  };

  const addMultiDocField = () => {
    setMultiDocs([...multiDocs, { number: "", status: "" }]);
  };

  const updateMultiDoc = (index, field, value) => {
    const updated = [...multiDocs];
    updated[index][field] = value;
    setMultiDocs(updated);
  };

  if (!password && !isLocked) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-6">
            <Lock
              className="mx-auto text-blue-600 mb-4"
              size={48}
            />
            <h2 className="text-gray-800">تنظیم رمز عبور</h2>
            <p className="text-gray-600 mt-2">
              لطفاً یک رمز عبور برای برنامه تعیین کنید
            </p>
          </div>
          <form
            onSubmit={handleSetPassword}
            className="space-y-4"
          >
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="رمز عبور جدید"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-right"
              required
            />
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              placeholder="تأیید رمز عبور"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-right"
              required
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
            >
              تنظیم رمز عبور
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (isLocked) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-6">
            <Lock
              className="mx-auto text-blue-600 mb-4"
              size={48}
            />
            <h2 className="text-gray-800">ورود به سیستم</h2>
            <p className="text-gray-600 mt-2">
              لطفاً رمز عبور ا وارد کنید
            </p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={tempPassword}
              onChange={(e) => setTempPassword(e.target.value)}
              placeholder="رمز عبور"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-right"
              required
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
            >
              ورود
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-3 rounded-xl">
                <FileText className="text-white" size={32} />
              </div>
              <div>
                <h1 className="text-gray-800">
                  سیستم مدیریت بایگانی
                </h1>
                <p className="text-gray-500">
                  تعداد پرونده‌ها: {documents.length}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsLocked(true)}
              className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition flex items-center gap-2"
            >
              <Lock size={18} />
              خروج
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition flex items-center gap-3"
          >
            <Plus className="text-blue-600" size={24} />
            <span className="text-gray-800">
              افزودن پرونده جدید
            </span>
          </button>

          <button
            onClick={() => setShowMultiAddModal(true)}
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition flex items-center gap-3"
          >
            <Plus className="text-green-600" size={24} />
            <span className="text-gray-800">
              افزودن چندین پرونده
            </span>
          </button>

          <button
            onClick={() => setShowMultiSearchModal(true)}
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition flex items-center gap-3"
          >
            <Search className="text-purple-600" size={24} />
            <span className="text-gray-800">
              جستجوی چندین پرونده
            </span>
          </button>

          <button
            onClick={() => setShowAllDocsModal(true)}
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition flex items-center gap-3"
          >
            <Eye className="text-indigo-600" size={24} />
            <span className="text-gray-800">
              نمایش تمام پرونده‌ها
            </span>
          </button>

          <button
            onClick={() => {
              setPasswordAction("change");
              setShowPasswordModal(true);
            }}
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition flex items-center gap-3"
          >
            <Lock className="text-orange-600" size={24} />
            <span className="text-gray-800">
              تغییر رمز عبور
            </span>
          </button>

          <button
            onClick={() => {
              setPasswordAction("disable");
              setShowPasswordModal(true);
            }}
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition flex items-center gap-3"
          >
            <EyeOff className="text-gray-600" size={24} />
            <span className="text-gray-800">
              غیرفعال کردن رمز
            </span>
          </button>

          <button
            onClick={() => {
              setPasswordAction("deleteAll");
              setShowPasswordModal(true);
            }}
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition flex items-center gap-3"
          >
            <Trash2 className="text-red-600" size={24} />
            <span className="text-gray-800">
              حذف تمام پرونده‌ها
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-gray-800 mb-4">
              جستجوی پرونده
            </h3>
            <form onSubmit={handleSearch} className="space-y-4">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="شماره پرونده"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-right"
              />
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
              >
                جستجو
              </button>
            </form>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-gray-800 mb-4">
              حذف پرونده
            </h3>
            <form onSubmit={handleDeleteByNumber} className="space-y-4">
              <input
                type="text"
                value={deleteNumber}
                onChange={(e) => setDeleteNumber(e.target.value)}
                placeholder="شماره پرونده"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-right"
              />
              <button
                type="submit"
                className="w-full bg-red-600 text-white py-3 rounded-xl hover:bg-red-700 transition"
              >
                حذف پرونده
              </button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-gray-800 mb-4">
              تغییر وضعیت پرونده
            </h3>
            <form
              onSubmit={handleUpdateStatus}
              className="space-y-4"
            >
              <input
                type="text"
                value={formData.number}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    number: e.target.value,
                  })
                }
                placeholder="شماره پرونده"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-right"
              />
              <input
                type="text"
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value,
                  })
                }
                placeholder="وضعیت جدید"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-right"
              />
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition"
              >
                تغییر وضعیت
              </button>
            </form>
          </div>
        </div>

        {documents.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
            <h3 className="text-gray-800 mb-4">
              آخرین پرونده‌ها
            </h3>
            <div className="space-y-3">
              {documents
                .slice(-5)
                .reverse()
                .map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p className="text-gray-800">
                        شماره: {doc.number}
                      </p>
                      <p className="text-gray-600">
                        وضعیت: {doc.status}
                      </p>
                      <p className="text-gray-500">
                        {doc.date}
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        handleDeleteDocument(doc.id)
                      }
                      className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
            </div>
          </div>
        )}

        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-6 w-full max-w-md">
              <div className="flex items-center justify-between mb-4">
                <h3>افزودن پرونده جدید</h3>
                <button onClick={() => setShowAddModal(false)}>
                  <X size={24} />
                </button>
              </div>
              <form
                onSubmit={handleAddDocument}
                className="space-y-4"
              >
                <input
                  type="text"
                  value={formData.number}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      number: e.target.value,
                    })
                  }
                  placeholder="شماره پرونده"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-right"
                  required
                />
                <input
                  type="text"
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value,
                    })
                  }
                  placeholder="وضعیت پرونده"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-right"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
                >
                  افزودن
                </button>
              </form>
            </div>
          </div>
        )}

        {showMultiAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3>افزودن چندین پرونده</h3>
                <button
                  onClick={() => setShowMultiAddModal(false)}
                >
                  <X size={24} />
                </button>
              </div>
              <form
                onSubmit={handleAddMultipleDocuments}
                className="space-y-4"
              >
                {multiDocs.map((doc, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={doc.number}
                      onChange={(e) =>
                        updateMultiDoc(
                          index,
                          "number",
                          e.target.value,
                        )
                      }
                      placeholder="شماره پرونده"
                      className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-right"
                    />
                    <input
                      type="text"
                      value={doc.status}
                      onChange={(e) =>
                        updateMultiDoc(
                          index,
                          "status",
                          e.target.value,
                        )
                      }
                      placeholder="وضعیت"
                      className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-right"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addMultiDocField}
                  className="w-full bg-green-500 text-white py-2 rounded-xl hover:bg-green-600 transition flex items-center justify-center gap-2"
                >
                  <Plus size={18} />
                  افزودن فیلد جدید
                </button>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
                >
                  ثبت پرونده‌ها
                </button>
              </form>
            </div>
          </div>
        )}

        {showMultiSearchModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-6 w-full max-w-md">
              <div className="flex items-center justify-between mb-4">
                <h3>جستجوی چندین پرونده</h3>
                <button
                  onClick={() => setShowMultiSearchModal(false)}
                >
                  <X size={24} />
                </button>
              </div>
              <form
                onSubmit={handleMultiSearch}
                className="space-y-4"
              >
                <input
                  type="text"
                  value={multiSearchTerm}
                  onChange={(e) =>
                    setMultiSearchTerm(e.target.value)
                  }
                  placeholder="شماره پرونده‌ها را با فاصله جدا کنید"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-right"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
                >
                  جستجو
                </button>
              </form>
            </div>
          </div>
        )}

        {showAllDocsModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-6 w-full max-w-4xl max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3>تمام پرونده‌ها ({documents.length})</h3>
                <button
                  onClick={() => setShowAllDocsModal(false)}
                >
                  <X size={24} />
                </button>
              </div>
              <div className="space-y-3">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p className="text-gray-800">
                        شماره: {doc.number}
                      </p>
                      <p className="text-gray-600">
                        وضعیت: {doc.status}
                      </p>
                      <p className="text-gray-500">
                        {doc.date}
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        handleDeleteDocument(doc.id)
                      }
                      className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {showPasswordModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-6 w-full max-w-md">
              <div className="flex items-center justify-between mb-4">
                <h3>
                  {passwordAction === "change"
                    ? "تغییر رمز عبور"
                    : passwordAction === "disable"
                      ? "غیرفعال کردن رمز عبور"
                      : "حذف تمام پرونده‌ها"}
                </h3>
                <button
                  onClick={() => {
                    setShowPasswordModal(false);
                    setTempPassword("");
                    setNewPassword("");
                    setConfirmPassword("");
                  }}
                >
                  <X size={24} />
                </button>
              </div>

              {passwordAction === "change" ? (
                <form
                  onSubmit={handleChangePassword}
                  className="space-y-4"
                >
                  <input
                    type="password"
                    value={tempPassword}
                    onChange={(e) =>
                      setTempPassword(e.target.value)
                    }
                    placeholder="رمز عبور فعلی"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-right"
                    required
                  />
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) =>
                      setNewPassword(e.target.value)
                    }
                    placeholder="رمز عبور جدید"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-right"
                    required
                  />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                    placeholder="تأیید رمز عبور جدید"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-right"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
                  >
                    تغییر رمز عبور
                  </button>
                </form>
              ) : passwordAction === "disable" ? (
                <form
                  onSubmit={handleDisablePassword}
                  className="space-y-4"
                >
                  <input
                    type="password"
                    value={tempPassword}
                    onChange={(e) =>
                      setTempPassword(e.target.value)
                    }
                    placeholder="رمز عبور فعلی"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-right"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full bg-orange-600 text-white py-3 rounded-xl hover:bg-orange-700 transition"
                  >
                    غیرفعال کردن رمز عبور
                  </button>
                </form>
              ) : (
                <form
                  onSubmit={handleDeleteAll}
                  className="space-y-4"
                >
                  <input
                    type="password"
                    value={tempPassword}
                    onChange={(e) =>
                      setTempPassword(e.target.value)
                    }
                    placeholder="رمز عبور فعلی"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 outline-none text-right"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full bg-red-600 text-white py-3 rounded-xl hover:bg-red-700 transition"
                  >
                    حذف تمام پرونده‌ها
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}