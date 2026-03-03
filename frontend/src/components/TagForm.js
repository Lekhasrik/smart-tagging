
// import React, { useState } from "react";
// import axios from "axios";
// import { motion } from "framer-motion";

// function TagForm() {
//   const [products, setProducts] = useState("");
//   const [tags, setTags] = useState("");
//   const [results, setResults] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async () => {
//     if (!products || !tags) return;

//     setLoading(true);

//     try {
//       const response = await axios.post(
//         "http://localhost:5000/api/tags/generate",
//         {
//           products: products.split(",").map(p => p.trim()),
//           tags: tags.split(",").map(t => t.trim()),
//         }
//       );

//       setResults(response.data);
//     } catch (error) {
//       console.error(error);
//     }

//     setLoading(false);
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 40 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6 }}
//       className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-3xl"
//     >
//       <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
//         Smart Product Tagging System
//       </h2>

//       {/* Input Section */}
//       <div className="space-y-6">
//         <textarea
//           placeholder="Enter products separated by comma"
//           value={products}
//           onChange={(e) => setProducts(e.target.value)}
//           className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
//           rows={4}
//         />

//         <textarea
//           placeholder="Enter tags separated by comma"
//           value={tags}
//           onChange={(e) => setTags(e.target.value)}
//           className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none transition"
//           rows={2}
//         />

//         <motion.button
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           onClick={handleSubmit}
//           className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:bg-indigo-700 transition"
//         >
//           {loading ? "Generating..." : "Generate Tags"}
//         </motion.button>
//       </div>

//       {/* Results Section */}
//       {results.length > 0 && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.3 }}
//           className="mt-12"
//         >
//           <h3 className="text-xl font-semibold mb-6 text-gray-700 border-b pb-3">
//             Results
//           </h3>

//           <div className="flex flex-col gap-8">
//             {results.map((item, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.2 }}
//                 className="bg-gray-100 p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300"
//               >
//                 <h4 className="font-bold text-lg text-gray-800 mb-4">
//                   {item.product}
//                 </h4>

//                 <div className="flex flex-wrap gap-3">
//                   {item.tags.map((tag, i) => (
//                     <span
//                       key={i}
//                       className="bg-indigo-500 text-white px-4 py-1 text-sm rounded-full shadow"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       )}
//     </motion.div>
//   );
// }

// export default TagForm;




import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function TagForm() {
  const [products, setProducts] = useState("");
  const [tags, setTags] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

const handleSubmit = async () => {
  if (!products || !tags) return;

  setLoading(true);

  try {
    const response = await axios.post(
      "http://localhost:5000/api/tags/generate",
      {
        products: products.split(",").map((p) => p.trim()),
        tags: tags.split(",").map((t) => t.trim()),
      }
    );

    setResults(response.data);

    // 🔥 CLEAR INPUT AFTER SUCCESS
    setProducts("");
    setTags("");

  } catch (error) {
    console.error(error);
  }

  setLoading(false);
};

  return (
    <div className="flex flex-col items-center gap-14 w-full max-w-3xl">

      {/* FORM BOX */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white shadow-2xl rounded-3xl p-10 w-full"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Smart Product Tagging System
        </h2>

        <div className="space-y-6">
          <textarea
            placeholder="Enter products separated by comma"
            value={products}
            onChange={(e) => setProducts(e.target.value)}
            className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
            rows={4}
          />

          <textarea
            placeholder="Enter tags separated by comma"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none transition"
            rows={2}
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSubmit}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:bg-indigo-700 transition"
          >
            {loading ? "Generating..." : "Generate Tags"}
          </motion.button>
        </div>
      </motion.div>

      {/* RESULT BOX */}
      {results.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white shadow-2xl rounded-3xl p-10 w-full"
        >
          <h3 className="text-2xl font-semibold mb-8 text-gray-800 text-center">
            Results
          </h3>

          <div className="flex flex-col gap-8">
            {results.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-gray-100 p-6 rounded-2xl shadow-md hover:shadow-xl transition"
              >
                <h4 className="font-bold text-lg text-gray-800 mb-4">
                  {item.product}
                </h4>

                <div className="flex flex-wrap gap-3">
                  {item.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-indigo-500 text-white px-4 py-1 text-sm rounded-full shadow"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

    </div>
  );
}

export default TagForm;