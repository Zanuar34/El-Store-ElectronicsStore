import { motion } from 'framer-motion';

// Home page component
const Home = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="min-h-[calc(100vh-200px)] relative"
    >
      {/* Hero Image Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="min-h-[calc(100vh-200px)] relative flex flex-col item-center"
      >
        {/* Background Image */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-50 to-gray-100">
          {/* Decorative pattern */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnQlMjB3YXRjaHxlbnwwfHwwfHx8fHw=&auto=format&fit=crop&w=1500&q=80')] bg-center bg-cover opacity-20"></div>
        </div>
        
        {/* Image Content */}
        <div className="relative z-10 flex h-full items-center justify-center px-4">
          <motion.img 
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnQlMjB3YXRjaHxlbnwwfHwwfHx8fHw=&auto=format&fit=crop&w=800&q=60"
            alt="Modern e-commerce store with products"
            className="max-w-full h-full object-contain"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
          />
        </div>
        
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 "></div>
      </motion.div>
      
      {/* Content Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="max-w-4xl mx-auto text-center px-4"
      >
        {/* Animated heading */}
        <motion.h1 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-black mb-6 flex items-center justify-center mt-12"
        >
          <div className="title"> Welcome to ElStore</div>
        </motion.h1>
        
        {/* Animated subheading */}
        <motion.p 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-xl md:text-2xl text-black mb-10 max-w-2xl flex items-center justify-center mx-auto mt-12"
        >
          Discover amazing products at unbeatable prices. 
          Shop the latest trends in electronics, fashion, and more.
        </motion.p>
        
        {/* Animated button */}
        <motion.a 
          href="/products"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-block"
        >
          Shop Now →
        </motion.a>
        
        {/* Featured categories */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10"
        >
          {/* Category 1 */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center space-y-4 transition-all duration-300 hover:shadow-lg"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mb-3">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <h3 className="font-semibold text-gray-800">Electronics</h3>
            <p className="text-gray-500 text-sm">Latest gadgets and devices</p>
          </motion.div>
          
          {/* Category 2 */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center space-y-4 transition-all duration-300 hover:shadow-lg"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-600 rounded-full flex items-center justify-center mb-3">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.523 5.754 18 7.5 18s3.332.523 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.213.477 4.5 1.253"></path>
              </svg>
            </div>
            <h3 className="font-semibold text-gray-800">Fashion</h3>
            <p className="text-gray-500 text-sm">Trendy clothing and accessories</p>
          </motion.div>
          
          {/* Category 3 */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center space-y-4 transition-all duration-300 hover:shadow-lg"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mb-3">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.646.646-.646 1.707 0 2.36M12 14l-4-4m0 0l4-4m-4 4a4 4 0 11-4-4 4 4 0 004 4z"></path>
              </svg>
            </div>
            <h3 className="font-semibold text-gray-800">Home & Living</h3>
            <p className="text-gray-500 text-sm">Everything for your home</p>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Home;