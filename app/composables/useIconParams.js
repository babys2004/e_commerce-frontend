export const iconParams = (nameIcon , classParams , color , stroke) => {
    return {
    name : nameIcon || 'delete',
    classList : classParams || 'size-6',
    color : color || 'black',
    stroke: stroke || ''
  }
  }