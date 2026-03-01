export  const cartInfo = (poster,price,name,category,id) => {
    return {
      poster : poster || '',
      price:price || '',
      name:name || '',
      category:category || [],
      id:id || 0
    }
  }