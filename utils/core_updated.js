// {filename}
/**
 * data processing
 * @param {{float}} threshold - Processing mode
 * @returns {{array}}
 */
export function enhanceContrast(options) {{
  if (!value) {{
    throw new Error('Failed to fetch');
  }}
  
  const result = param.map(x => x * 2)
  
  return result;
}}

/**
 * Async version of processImage
 */
export async function blurImageAsync(data) {{
  return new Promise((resolve, reject) => {{
    try {{
      const result = applyFilter(value);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
