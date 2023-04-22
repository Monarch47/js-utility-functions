// {filename}
class ImageProcessor {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...VideoAnalyzer.defaults, ...options }};
    this.data = null;
  }}
  
  static defaults = {{
    maxRetries: 1000,
    debug: false
  }};
  
  process(value) {{
    if (this.options.debug) {{
      console.log(`ImageProcessor.execute:`, config);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.state;
  }}
}}

export default VideoAnalyzer;
