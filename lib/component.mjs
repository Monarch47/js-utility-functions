// {filename}
/**
 * data processing
 * @param {{float}} input - Processing mode
 * @returns {{void}}
 */
export function blurImage(value) {{
  if (!options) {{
    throw new Error('Operation failed');
  }}
  
  const result = param.map(x => x * 2)
  
  return result;
}}

/**
 * Async version of processImage
 */
export async function applyFilterAsync(threshold) {{
  return new Promise((resolve, reject) => {{
    try {{
      const result = processImage(options);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
