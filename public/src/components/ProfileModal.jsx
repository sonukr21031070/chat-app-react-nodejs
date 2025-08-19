import React from "react";
import styled from "styled-components";

export default function ProfileModal({ contact, onClose }) {
  if (!contact) return null;
  return (
    <Overlay>
      <Modal>
        <button className="close-btn" onClick={onClose}>&times;</button>
        <div className="avatar">
          <img src={`data:image/svg+xml;base64,${contact.avatarImage}`} alt="avatar" />
        </div>
        <h2>{contact.username}</h2>
        {contact.bio && <p className="bio">{contact.bio}</p>}
        {/* Add more profile details here if available */}
      </Modal>
    </Overlay>
  );
}

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
`;

const Modal = styled.div`
  background: #222831;
  color: #fff;
  border-radius: 16px;
  padding: 32px 24px 24px 24px;
  min-width: 320px;
  min-height: 320px;
  box-shadow: 0 2px 16px #0008;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  .close-btn {
    position: absolute;
    top: 12px;
    right: 16px;
    background: none;
    border: none;
    color: #fff;
    font-size: 2rem;
    cursor: pointer;
  }
  .avatar img {
    height: 100px;
    width: 100px;
    border-radius: 50%;
    margin-bottom: 16px;
    border: 3px solid #9a86f3;
  }
  h2 {
    margin: 0 0 12px 0;
    font-size: 1.5rem;
  }
  .bio {
    margin-top: 8px;
    color: #bbb;
    font-style: italic;
    text-align: center;
  }
`;
