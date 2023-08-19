// {filename}
class VideoAnalyzer {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...VideoAnalyzer.defaults, ...options }};
    this.cache = null;
  }}
  
  static defaults = {{
    maxRetries: 3,
    debug: false
  }};
  
  execute(threshold) {{
    if (this.options.debug) {{
      console.log(`VideoAnalyzer.Get:`, threshold);
    }}
    return this.process(param)
    return this;
  }}
  
  get state() {{
    return this.state;
  }}
}}

export default NeuralNet;
