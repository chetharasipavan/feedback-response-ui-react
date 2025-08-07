// Write your React code here.
import {Component} from 'react'
import './index.css'

class Feedback extends Component {
  state = {isFeedbackHitted: false}

  onClickEmoji = () => {
    this.setState({isFeedbackHitted: true}, () => {
      console.log(this.state) // logs updated state after setState
    })
  }

  renderEmojiCard = () => {
    const {resources} = this.props
    const {emojis} = resources

    return (
      <div className="feedback-question-container">
        <h1 className="feedback-question">
          How satisfied are you with our customer support performance?
        </h1>
        <ul className="emojis-list">
          {emojis.map(emoji => (
            <li key={emoji.id}>
              <button
                type="button"
                className="emoji-btn"
                onClick={this.onClickEmoji}
              >
                <img
                  src={emoji.imageUrl}
                  alt={emoji.name}
                  className="emoji-img"
                />
                <p className="emoji-name">{emoji.name}</p>
              </button>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  renderFeedbackResponse = () => {
    const {resources} = this.props
    const {loveEmojiUrl} = resources

    return (
      <div className="feedback-container">
        <img src={loveEmojiUrl} alt="love emoji" className="love-emoji" />
        <h1 className="feedback-heading">Thank You!</h1>
        <p className="feedback-description">
          We will use your feedback to improve our customer support performance.
        </p>
      </div>
    )
  }

  render() {
    const {isFeedbackHitted} = this.state

    return (
      <div className="app-container">
        <div className="feedback-card">
          {isFeedbackHitted
            ? this.renderFeedbackResponse()
            : this.renderEmojiCard()}
        </div>
      </div>
    )
  }
}

export default Feedback
