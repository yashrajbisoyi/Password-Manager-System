import React, { useEffect, useRef, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'passwords';
const initialFormState = { site: '', username: '', password: '' };

const Manager = () => {
  const toggleIconRef = useRef(null);
  const passwordRef = useRef(null);
  const [form, setForm] = useState(initialFormState);
  const [passwordArray, setPasswordArray] = useState([]);

  useEffect(() => {
    const passwords = localStorage.getItem(STORAGE_KEY);

    if (passwords) {
      setPasswordArray(JSON.parse(passwords));
    }
  }, []);

  const showPassword = () => {
    if (!toggleIconRef.current || !passwordRef.current) {
      return;
    }

    const isHidden = toggleIconRef.current.src.includes('/icons/hide.png');
    passwordRef.current.type = isHidden ? 'password' : 'text';
    toggleIconRef.current.src = isHidden ? '/icons/eye.png' : '/icons/hide.png';
  };

  const persistPasswords = (updatedPasswords) => {
    setPasswordArray(updatedPasswords);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPasswords));
  };

  const savePassword = () => {
    if (form.site.length <= 3 || form.username.length <= 3 || form.password.length <= 3) {
      toast.error('Password not saved. Fill all fields with at least 4 characters.', {
        position: 'top-right',
        autoClose: 3000,
        theme: 'light',
      });
      return;
    }

    const updatedPasswords = form.id
      ? passwordArray.map((item) => (item.id === form.id ? form : item))
      : [...passwordArray, { ...form, id: uuidv4() }];

    persistPasswords(updatedPasswords);
    setForm(initialFormState);
    if (passwordRef.current) {
      passwordRef.current.type = 'password';
    }
    if (toggleIconRef.current) {
      toggleIconRef.current.src = '/icons/eye.png';
    }

    toast.success(form.id ? 'Password updated!' : 'Password saved!', {
      position: 'top-right',
      autoClose: 3000,
      theme: 'light',
    });
  };

  const editPassword = (id) => {
    const selectedPassword = passwordArray.find((item) => item.id === id);

    if (selectedPassword) {
      setForm(selectedPassword);
    }
  };

  const deletePassword = (id) => {
    const confirmed = window.confirm('Do you really want to delete this password?');

    if (!confirmed) {
      return;
    }

    const updatedPasswords = passwordArray.filter((item) => item.id !== id);
    persistPasswords(updatedPasswords);

    if (form.id === id) {
      setForm(initialFormState);
    }

    toast.success('Password deleted successfully', {
      position: 'top-right',
      autoClose: 3000,
      theme: 'light',
    });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard', {
        position: 'top-right',
        autoClose: 3000,
        theme: 'light',
      });
    } catch (error) {
      toast.error('Clipboard copy failed', {
        position: 'top-right',
        autoClose: 3000,
        theme: 'light',
      });
    }
  };

  const openSite = (site) => {
    if (site.startsWith('http://') || site.startsWith('https://')) {
      return site;
    }

    return `https://${site}`;
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <div className="absolute top-0 -z-10 h-full w-full bg-white">
        <div className="absolute bottom-auto left-auto right-0 top-0 h-[500px] w-[500px] -translate-x-[30%] translate-y-[20%] rounded-full bg-[rgba(133,205,147,0.5)] opacity-50 blur-[80px]"></div>
      </div>
      <div className="p-3 md:mycontainer min-h-[78vh]">
        <h1 className="text-4xl font-bold text-center">
          <span className="text-green-700">/ &lt;</span>
          <span>Pass</span>
          <span className="text-green-500">OP/ &gt;</span>
        </h1>
        <p className="text-green-900 text-center text-lg">Your own password manager</p>

        <div className="flex flex-col p-4 text-black gap-8 items-center">
          <input
            value={form.site}
            onChange={handleChange}
            placeholder="Enter website URL"
            className="rounded-full border border-green-500 w-full p-4 py-1"
            type="text"
            name="site"
            id="site"
          />

          <div className="flex flex-col md:flex-row justify-between w-full gap-8">
            <input
              value={form.username}
              onChange={handleChange}
              placeholder="Enter Username"
              className="rounded-full border border-green-500 w-full p-4 py-1"
              type="text"
              name="username"
              id="username"
            />

            <div className="relative w-full">
              <input
                ref={passwordRef}
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="rounded-full border border-green-500 w-full p-4 py-1 pr-10"
                type="password"
                name="password"
                id="password"
              />
              <span className="absolute right-2 top-1 cursor-pointer" onClick={showPassword}>
                <img ref={toggleIconRef} className="p-1" width={28} src="/icons/eye.png" alt="Toggle password visibility" />
              </span>
            </div>
          </div>

          <button
            onClick={savePassword}
            className="border-green-900 gap-2 flex justify-center items-center px-8 py-2 w-fit hover:border-1 hover:bg-green-300 text-black bg-green-400 rounded-full"
          >
            <lord-icon src="https://cdn.lordicon.com/jgnvfzqg.json" trigger="hover"></lord-icon>
            {form.id ? 'Update password' : 'Save password'}
          </button>
        </div>

        <div className="passwords">
          <h2 className="font-bold text-2xl py-4">Your passwords</h2>
          {passwordArray.length === 0 && <div>No passwords to show</div>}

          {passwordArray.length !== 0 && (
            <table className="mb-2 table-auto w-full overflow-hidden rounded-md">
              <thead className="bg-green-800 text-white">
                <tr>
                  <th className="py-2">Site</th>
                  <th className="py-2">UserName</th>
                  <th className="py-2">Password</th>
                  <th className="py-2">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-green-100">
                {passwordArray.map((item) => (
                  <tr key={item.id}>
                    <td className="py-2 border border-white text-center">
                      <div className="flex items-center justify-center">
                        <a className="px-4 text-2xl" href={openSite(item.site)} target="_blank" rel="noreferrer">
                          <span>{item.site}</span>
                        </a>
                        <div className="cursor-pointer size-7 lordiconcopy" onClick={() => { copyText(item.site); }}>
                          <img className="w-18 h-18" src="/icons/copy.png" alt="Copy site" />
                        </div>
                      </div>
                    </td>

                    <td className="py-2 border border-white text-center">
                      <div className="flex items-center justify-center">
                        <span>{item.username}</span>
                        <div className="cursor-pointer size-7 lordiconcopy" onClick={() => { copyText(item.username); }}>
                          <img className="w-18 h-18" src="/icons/copy.png" alt="Copy username" />
                        </div>
                      </div>
                    </td>

                    <td className="py-2 border border-white text-center">
                      <div className="flex items-center justify-center">
                        <span>{item.password}</span>
                        <div className="cursor-pointer size-7 lordiconcopy" onClick={() => { copyText(item.password); }}>
                          <img className="w-18 h-18" src="/icons/copy.png" alt="Copy password" />
                        </div>
                      </div>
                    </td>

                    <td className="py-2 border border-white text-center">
                      <span className="cursor-pointer mx-1" onClick={() => { editPassword(item.id); }}>
                        <lord-icon src="https://cdn.lordicon.com/wuvorxbv.json" trigger="hover"></lord-icon>
                      </span>
                      <span className="cursor-pointer mx-1" onClick={() => { deletePassword(item.id); }}>
                        <lord-icon src="https://cdn.lordicon.com/drxwpfop.json" trigger="hover"></lord-icon>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;
