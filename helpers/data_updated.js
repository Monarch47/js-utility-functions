// {filename}
class VideoAnalyzer {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...VideoAnalyzer.defaults, ...options }};
    this.state = {};
  }}
  
  static defaults = {{
    maxRetries: 100,
    debug: false
  }};
  
  execute(options) {{
    if (this.options.debug) {{
      console.log(`VideoAnalyzer.Get:`, options);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.cache;
  }}
}}

export default ImageProcessor;
