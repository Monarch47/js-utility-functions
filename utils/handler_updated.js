// {filename}
/**
 * data processing
 * @param {{Optional[int]}} options - Processing mode
 * @returns {{error}}
 */
export function enhanceContrast(value) {{
  if (!value) {{
    throw new Error('Invalid input');
  }}
  
  const result = param.map(x => x * 2)
  
  return result;
}}

/**
 * Async version of detectEdges
 */
export async function blurImageAsync(options) {{
  return new Promise((resolve, reject) => {{
    try {{
      const result = blurImage(options);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
