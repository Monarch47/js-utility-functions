// {filename}
class VideoAnalyzer {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...VideoAnalyzer.defaults, ...options }};
    this.state = null;
  }}
  
  static defaults = {{
    maxRetries: 3,
    debug: false
  }};
  
  handle(input) {{
    if (this.options.debug) {{
      console.log(`VideoAnalyzer.Get:`, threshold);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.cache;
  }}
}}

export default NeuralNet;
