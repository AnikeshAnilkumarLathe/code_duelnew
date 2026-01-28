import React, { useState } from 'react';
import Icon from '../AppIcon';
import Input from '../ui/Input';
import Button from '../ui/Button';
import Select from '../ui/Select';
import { User } from '../../interfaces';

interface PersonalInfoTabProps {
  user: User;
  onUpdateUser: (user: User) => void;
}

const PersonalInfoTab: React.FC<PersonalInfoTabProps> = ({ user, onUpdateUser }) => {
  const [formData, setFormData] = useState({
    displayName: user?.displayName || user?.username || '',
    bio: user?.bio || '',
    location: user?.location || '',
    website: user?.website || '',
    preferredLanguage: user?.preferredLanguage || 'javascript',
    experience: user?.experience || 'intermediate',
    github: user?.github || '',
    linkedin: user?.linkedin || ''
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const programmingLanguages = [
    { value: 'javascript', label: 'JavaScript' },
    { value: 'python', label: 'Python' },
    { value: 'java', label: 'Java' },
    { value: 'cpp', label: 'C++' },
    { value: 'csharp', label: 'C#' },
    { value: 'go', label: 'Go' },
    { value: 'rust', label: 'Rust' },
    { value: 'typescript', label: 'TypeScript' }
  ];

  const experienceLevels = [
    { value: 'beginner', label: 'Beginner (0-1 years)' },
    { value: 'intermediate', label: 'Intermediate (1-3 years)' },
    { value: 'advanced', label: 'Advanced (3-5 years)' },
    { value: 'expert', label: 'Expert (5+ years)' }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData?.displayName?.trim()) {
      newErrors.displayName = 'Display name is required';
    }

    if (formData?.website && !formData?.website?.match(/^https?:\/\/.+/)) {
      newErrors.website = 'Please enter a valid URL (starting with http:// or https://)';
    }

    if (formData?.bio?.length > 500) {
      newErrors.bio = 'Bio must be less than 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setIsSaving(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const updatedUser = {
        ...user,
        ...formData,
        lastUpdated: new Date()?.toISOString()
      };

      onUpdateUser(updatedUser);
      setIsEditing(false);
    } catch (error) {
      console.error('Error saving profile:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      displayName: user?.displayName || user?.username || '',
      bio: user?.bio || '',
      location: user?.location || '',
      website: user?.website || '',
      preferredLanguage: user?.preferredLanguage || 'javascript',
      experience: user?.experience || 'intermediate',
      github: user?.github || '',
      linkedin: user?.linkedin || ''
    });
    setErrors({});
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-card-foreground">Personal Information</h2>
        {!isEditing ? (
          <Button
            variant="outline"
            onClick={() => setIsEditing(true)}
            iconName="Edit"
            iconPosition="left"
          >
            Edit Profile
          </Button>
        ) : (
          <div className="flex space-x-2">
            <Button
              variant="outline"
              onClick={handleCancel}
              disabled={isSaving}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              onClick={handleSave}
              loading={isSaving}
              iconName="Save"
              iconPosition="left"
            >
              Save Changes
            </Button>
          </div>
        )}
      </div>
      {/* Form Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Display Name"
          type="text"
          value={formData?.displayName}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('displayName', e?.target?.value)}
          disabled={!isEditing}
          error={errors?.displayName}
          required
          placeholder="Enter your display name"
        />

        <Input
          label="Location"
          type="text"
          value={formData?.location}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('location', e?.target?.value)}
          disabled={!isEditing}
          placeholder="City, Country"
        />

        <Input
          label="Website"
          type="url"
          value={formData?.website}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('website', e?.target?.value)}
          disabled={!isEditing}
          error={errors?.website}
          placeholder="https://yourwebsite.com"
        />

        <Select
          label="Preferred Language"
          options={programmingLanguages}
          value={formData?.preferredLanguage}
          onChange={(value: string | number | (string | number)[]) => handleInputChange('preferredLanguage', String(value))}
          disabled={!isEditing}
        />

        <Select
          label="Experience Level"
          options={experienceLevels}
          value={formData?.experience}
          onChange={(value: string | number | (string | number)[]) => handleInputChange('experience', String(value))}
          disabled={!isEditing}
        />

        <Input
          label="GitHub Username"
          type="text"
          value={formData?.github}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('github', e?.target?.value)}
          disabled={!isEditing}
          placeholder="github-username"
        />

        <Input
          label="LinkedIn Profile"
          type="text"
          value={formData?.linkedin}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('linkedin', e?.target?.value)}
          disabled={!isEditing}
          placeholder="linkedin-profile-url"
        />
      </div>
      {/* Bio Section */}
      <div>
        <label className="block text-sm font-medium text-card-foreground mb-2">
          Bio
        </label>
        <textarea
          value={formData?.bio}
          onChange={(e) => handleInputChange('bio', e?.target?.value)}
          disabled={!isEditing}
          placeholder="Tell us about yourself, your coding journey, and interests..."
          rows={4}
          maxLength={500}
          className={`w-full px-3 py-2 bg-input border border-border rounded-md text-card-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none ${
            !isEditing ? 'opacity-60 cursor-not-allowed' : ''
          } ${errors?.bio ? 'border-error' : ''}`}
        />
        <div className="flex justify-between items-center mt-1">
          {errors?.bio && (
            <span className="text-sm text-error">{errors?.bio}</span>
          )}
          <span className="text-xs text-muted-foreground ml-auto">
            {formData?.bio?.length}/500 characters
          </span>
        </div>
      </div>
      {/* Social Links Preview */}
      {(formData?.github || formData?.linkedin || formData?.website) && (
        <div className="bg-muted/50 rounded-lg p-4">
          <h3 className="text-sm font-medium text-card-foreground mb-3">Social Links</h3>
          <div className="flex flex-wrap gap-2">
            {formData?.github && (
              <a
                href={`https://github.com/${formData?.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-card border border-border rounded-md px-3 py-2 text-sm hover:bg-muted transition-colors duration-200"
              >
                <Icon name="Github" size={16} />
                <span>GitHub</span>
              </a>
            )}
            {formData?.linkedin && (
              <a
                href={formData?.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-card border border-border rounded-md px-3 py-2 text-sm hover:bg-muted transition-colors duration-200"
              >
                <Icon name="Linkedin" size={16} />
                <span>LinkedIn</span>
              </a>
            )}
            {formData?.website && (
              <a
                href={formData?.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-card border border-border rounded-md px-3 py-2 text-sm hover:bg-muted transition-colors duration-200"
              >
                <Icon name="Globe" size={16} />
                <span>Website</span>
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PersonalInfoTab;